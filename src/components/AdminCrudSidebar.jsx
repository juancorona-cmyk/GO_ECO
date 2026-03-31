import React, { useCallback, useEffect, useMemo, useState } from 'react';
import '../styles/AdminCrudSidebar.css';

const EMPTY_PRODUCT = {
  nombre: '',
  descripcion: '',
  precio: '',
  stock: '',
  categoriaId: '',
  imagenUrl: '',
};

const EMPTY_CATEGORY = {
  nombre: '',
  descripcion: '',
  imagenUrl: '',
};

const EMPTY_USER = {
  nombre: '',
  apellidoPaterno: '',
  apellidoMaterno: '',
  correo: '',
  telefono: '',
  rol: 'usuario',
  contrasena: '',
};

async function fetchJson(url, options = {}) {
  const response = await fetch(url, { credentials: 'include', ...options });
  const data = await response.json().catch(() => ({}));
  return { response, data };
}

export default function AdminCrudSidebar() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('productos');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [categoryForm, setCategoryForm] = useState(EMPTY_CATEGORY);
  const [userForm, setUserForm] = useState(EMPTY_USER);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [currentRole, setCurrentRole] = useState('');

  const resetStatus = useCallback(() => setStatus({ type: '', text: '' }), []);

  const ensureAdmin = useCallback(async () => {
    const { response, data } = await fetchJson('/api/me');
    const role = String(data?.user?.rol || '').toLowerCase();
    const isPrivileged = response.ok && data?.success && (role === 'admin' || role === 'superusuario');
    if (!isPrivileged) {
      setStatus({ type: 'error', text: 'Sesion no autorizada para administracion.' });
      setCurrentRole('');
    } else {
      setCurrentRole(role);
    }
    return isPrivileged;
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    resetStatus();

    try {
      const [productsRes, categoriesRes, usersRes] = await Promise.all([
        fetchJson('/api/productos'),
        fetchJson('/api/productos/categorias'),
        fetchJson('/api/admin/usuarios'),
      ]);

      if (productsRes.response.ok && productsRes.data?.success) {
        setProducts(Array.isArray(productsRes.data.productos) ? productsRes.data.productos : []);
      }

      if (categoriesRes.response.ok && categoriesRes.data?.success) {
        setCategories(Array.isArray(categoriesRes.data.categorias) ? categoriesRes.data.categorias : []);
      }

      if (usersRes.response.ok && usersRes.data?.success) {
        setUsers(Array.isArray(usersRes.data.usuarios) ? usersRes.data.usuarios : []);
      }
    } catch (error) {
      setStatus({ type: 'error', text: 'No se pudieron cargar datos del panel.' });
    } finally {
      setLoading(false);
    }
  }, [resetStatus]);

  useEffect(() => {
    const openCrud = async () => {
      const ok = await ensureAdmin();
      if (!ok) return;
      setOpen(true);
      await loadData();
    };

    const handler = (event) => {
      const requestedTab = event?.detail?.tab;
      if (requestedTab === 'productos' || requestedTab === 'categorias' || requestedTab === 'usuarios') {
        setActiveTab(requestedTab);
      }
      void openCrud();
    };

    window.addEventListener('admin:openCrudSidebar', handler);
    return () => window.removeEventListener('admin:openCrudSidebar', handler);
  }, [ensureAdmin, loadData]);

  const selectedProduct = useMemo(
    () => products.find((p) => String(p.id) === String(selectedProductId)) || null,
    [products, selectedProductId]
  );

  const selectedCategory = useMemo(
    () => categories.find((c) => String(c.id || c.Id_Categoria) === String(selectedCategoryId)) || null,
    [categories, selectedCategoryId]
  );

  const selectedUser = useMemo(
    () => users.find((u) => String(u.id) === String(selectedUserId)) || null,
    [users, selectedUserId]
  );

  useEffect(() => {
    if (!selectedProduct) return;
    setProductForm({
      nombre: selectedProduct.nombre || '',
      descripcion: selectedProduct.descripcion || '',
      precio: selectedProduct.precio != null ? String(selectedProduct.precio) : '',
      stock: selectedProduct.stock != null ? String(selectedProduct.stock) : '',
      categoriaId: selectedProduct.categoriaId != null ? String(selectedProduct.categoriaId) : '',
      imagenUrl: selectedProduct.imagen || '',
    });
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedCategory) return;
    setCategoryForm({
      nombre: selectedCategory.nombre || selectedCategory.Nombre || '',
      descripcion: selectedCategory.descripcion || selectedCategory.Descripcion || '',
      imagenUrl: selectedCategory.imagen || selectedCategory.Imagen_URL || '',
    });
  }, [selectedCategory]);

  useEffect(() => {
    if (!selectedUser) return;
    setUserForm({
      nombre: selectedUser.nombre || '',
      apellidoPaterno: selectedUser.apellidoPaterno || '',
      apellidoMaterno: selectedUser.apellidoMaterno || '',
      correo: selectedUser.correo || '',
      telefono: selectedUser.telefono || '',
      rol: String(selectedUser.rol || 'usuario').toLowerCase(),
      contrasena: '',
    });
  }, [selectedUser]);

  const handleCreateProduct = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;

    if (!productForm.nombre || !productForm.precio || !productForm.categoriaId || !productForm.imagenUrl) {
      setStatus({ type: 'error', text: 'Completa los campos obligatorios del producto.' });
      return;
    }

    const fd = new FormData();
    fd.append('nombre', productForm.nombre.trim());
    fd.append('descripcion', productForm.descripcion.trim());
    fd.append('precio', String(Number(productForm.precio)));
    fd.append('stockDisponible', String(Number(productForm.stock || 0)));
    fd.append('categoriaId', String(Number(productForm.categoriaId)));
    fd.append('imagenes', productForm.imagenUrl.trim());

    const { response, data } = await fetchJson('/api/productos/crear', { method: 'POST', body: fd });
    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo crear el producto.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Producto creado correctamente.' });
    setProductForm(EMPTY_PRODUCT);
    await loadData();
  };

  const handleCreateCategory = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;

    if (!categoryForm.nombre.trim()) {
      setStatus({ type: 'error', text: 'El nombre de categoria es obligatorio.' });
      return;
    }

    const payload = {
      nombre: categoryForm.nombre.trim(),
      descripcion: categoryForm.descripcion.trim(),
      imagenUrl: categoryForm.imagenUrl.trim(),
    };

    const { response, data } = await fetchJson('/api/categorias/crear', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo crear la categoria.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Categoria creada correctamente.' });
    setCategoryForm(EMPTY_CATEGORY);
    await loadData();
  };

  const handleUpdateProduct = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;
    if (!selectedProductId) {
      setStatus({ type: 'error', text: 'Selecciona un producto para actualizar.' });
      return;
    }
    if (!productForm.nombre || !productForm.precio || !productForm.categoriaId) {
      setStatus({ type: 'error', text: 'Completa nombre, precio y categoria para actualizar.' });
      return;
    }

    const payload = {
      nombre: productForm.nombre.trim(),
      descripcion: productForm.descripcion.trim(),
      precio: Number(productForm.precio),
      stockDisponible: Number(productForm.stock || 0),
      categoriaId: Number(productForm.categoriaId),
      imagenUrl: productForm.imagenUrl.trim(),
    };

    const { response, data } = await fetchJson(`/api/admin/productos/${selectedProductId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo actualizar el producto.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Producto actualizado correctamente.' });
    await loadData();
  };

  const handleDeleteProduct = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;
    if (!selectedProductId) {
      setStatus({ type: 'error', text: 'Selecciona un producto para eliminar.' });
      return;
    }

    const confirmed = window.confirm('Esta accion eliminara el producto. Deseas continuar?');
    if (!confirmed) return;

    const { response, data } = await fetchJson(`/api/admin/productos/${selectedProductId}`, {
      method: 'DELETE',
    });

    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo eliminar el producto.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Producto eliminado correctamente.' });
    setSelectedProductId('');
    setProductForm(EMPTY_PRODUCT);
    await loadData();
  };

  const handleUpdateCategory = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;
    if (!selectedCategoryId) {
      setStatus({ type: 'error', text: 'Selecciona una categoria para actualizar.' });
      return;
    }
    if (!categoryForm.nombre.trim()) {
      setStatus({ type: 'error', text: 'El nombre de categoria es obligatorio.' });
      return;
    }

    const payload = {
      nombre: categoryForm.nombre.trim(),
      descripcion: categoryForm.descripcion.trim(),
      imagenUrl: categoryForm.imagenUrl.trim(),
    };

    const { response, data } = await fetchJson(`/api/admin/categorias/${selectedCategoryId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo actualizar la categoria.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Categoria actualizada correctamente.' });
    await loadData();
  };

  const handleDeleteCategory = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;
    if (!selectedCategoryId) {
      setStatus({ type: 'error', text: 'Selecciona una categoria para eliminar.' });
      return;
    }

    const confirmed = window.confirm('Esta accion eliminara la categoria si no tiene productos enlazados. Continuar?');
    if (!confirmed) return;

    const { response, data } = await fetchJson(`/api/admin/categorias/${selectedCategoryId}`, {
      method: 'DELETE',
    });

    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo eliminar la categoria.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Categoria eliminada correctamente.' });
    setSelectedCategoryId('');
    setCategoryForm(EMPTY_CATEGORY);
    await loadData();
  };

  const handleCreateUser = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;

    if (!userForm.nombre.trim() || !userForm.apellidoPaterno.trim() || !userForm.correo.trim() || !userForm.contrasena.trim()) {
      setStatus({ type: 'error', text: 'Nombre, apellido paterno, correo y contrasena son obligatorios.' });
      return;
    }

    const payload = {
      nombre: userForm.nombre.trim(),
      apellidoPaterno: userForm.apellidoPaterno.trim(),
      apellidoMaterno: userForm.apellidoMaterno.trim(),
      correo: userForm.correo.trim(),
      telefono: userForm.telefono.trim(),
      rol: userForm.rol,
      contrasena: userForm.contrasena,
    };

    const { response, data } = await fetchJson('/api/admin/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo crear el usuario.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Usuario creado correctamente.' });
    setUserForm(EMPTY_USER);
    await loadData();
  };

  const handleUpdateUser = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;
    if (!selectedUserId) {
      setStatus({ type: 'error', text: 'Selecciona un usuario para actualizar.' });
      return;
    }

    if (!userForm.nombre.trim() || !userForm.apellidoPaterno.trim() || !userForm.correo.trim()) {
      setStatus({ type: 'error', text: 'Nombre, apellido paterno y correo son obligatorios.' });
      return;
    }

    const payload = {
      nombre: userForm.nombre.trim(),
      apellidoPaterno: userForm.apellidoPaterno.trim(),
      apellidoMaterno: userForm.apellidoMaterno.trim(),
      correo: userForm.correo.trim(),
      telefono: userForm.telefono.trim(),
      rol: userForm.rol,
      contrasena: userForm.contrasena.trim(),
    };

    const { response, data } = await fetchJson(`/api/admin/usuarios/${selectedUserId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo actualizar el usuario.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Usuario actualizado correctamente.' });
    setUserForm((prev) => ({ ...prev, contrasena: '' }));
    await loadData();
  };

  const handleDeleteUser = async () => {
    const ok = await ensureAdmin();
    if (!ok) return;
    if (!selectedUserId) {
      setStatus({ type: 'error', text: 'Selecciona un usuario para eliminar.' });
      return;
    }

    if (currentRole !== 'superusuario') {
      setStatus({ type: 'error', text: 'Solo superusuario puede eliminar usuarios.' });
      return;
    }

    const confirmed = window.confirm('Esta accion eliminara al usuario seleccionado. Deseas continuar?');
    if (!confirmed) return;

    const { response, data } = await fetchJson(`/api/admin/usuarios/${selectedUserId}`, {
      method: 'DELETE',
    });

    if (!response.ok || !data?.success) {
      setStatus({ type: 'error', text: data?.error || 'No se pudo eliminar el usuario.' });
      return;
    }

    setStatus({ type: 'ok', text: 'Usuario eliminado correctamente.' });
    setSelectedUserId('');
    setUserForm(EMPTY_USER);
    await loadData();
  };

  return (
    <aside className={`admin-crud ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="admin-crud__header">
        <div>
          <p className="admin-crud__title">Gestion de productos</p>
          <p className="admin-crud__subtitle">CRUD admin con validacion de sesion</p>
        </div>
        <button className="admin-crud__close" type="button" onClick={() => setOpen(false)}>
          Cerrar
        </button>
      </div>

      <div className="admin-crud__tabs">
        <button className={`admin-crud__tab ${activeTab === 'productos' ? 'active' : ''}`} type="button" onClick={() => setActiveTab('productos')}>
          Productos
        </button>
        <button className={`admin-crud__tab ${activeTab === 'categorias' ? 'active' : ''}`} type="button" onClick={() => setActiveTab('categorias')}>
          Categorias
        </button>
        <button className={`admin-crud__tab ${activeTab === 'usuarios' ? 'active' : ''}`} type="button" onClick={() => setActiveTab('usuarios')}>
          Usuarios
        </button>
      </div>

      <div className="admin-crud__content">
        {status.text ? <p className={`admin-crud__status ${status.type === 'ok' ? 'ok' : 'error'}`}>{status.text}</p> : null}
        {loading ? <p className="admin-crud__meta">Cargando datos...</p> : null}

        {activeTab === 'productos' && (
          <>
            <section className="admin-crud__card">
              <h4>Crear producto</h4>
              <div className="admin-crud__grid">
                <input className="admin-crud__input" placeholder="Nombre" value={productForm.nombre} onChange={(e) => setProductForm((p) => ({ ...p, nombre: e.target.value }))} />
                <input className="admin-crud__input" placeholder="Precio" type="number" min="0" step="0.01" value={productForm.precio} onChange={(e) => setProductForm((p) => ({ ...p, precio: e.target.value }))} />
                <input className="admin-crud__input" placeholder="Stock" type="number" min="0" value={productForm.stock} onChange={(e) => setProductForm((p) => ({ ...p, stock: e.target.value }))} />
                <select className="admin-crud__select" value={productForm.categoriaId} onChange={(e) => setProductForm((p) => ({ ...p, categoriaId: e.target.value }))}>
                  <option value="">Categoria</option>
                  {categories.map((c) => (
                    <option key={c.id || c.Id_Categoria} value={c.id || c.Id_Categoria}>{c.nombre || c.Nombre}</option>
                  ))}
                </select>
              </div>
              <textarea className="admin-crud__textarea" placeholder="Descripcion" value={productForm.descripcion} onChange={(e) => setProductForm((p) => ({ ...p, descripcion: e.target.value }))} />
              <input className="admin-crud__input" placeholder="URL imagen principal" value={productForm.imagenUrl} onChange={(e) => setProductForm((p) => ({ ...p, imagenUrl: e.target.value }))} />
              <div className="admin-crud__actions">
                <button className="admin-crud__btn primary" type="button" onClick={handleCreateProduct}>Crear</button>
              </div>
            </section>

            <section className="admin-crud__card">
              <h4>Editar o eliminar producto</h4>
              <select className="admin-crud__select" value={selectedProductId} onChange={(e) => setSelectedProductId(e.target.value)}>
                <option value="">Selecciona producto</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>
              <div className="admin-crud__actions">
                <button className="admin-crud__btn warning" type="button" onClick={handleUpdateProduct}>Actualizar</button>
                <button className="admin-crud__btn danger" type="button" onClick={handleDeleteProduct}>Eliminar</button>
              </div>
              <p className="admin-crud__meta">Selecciona un producto para cargar sus datos en el formulario superior y aplicar cambios.</p>
            </section>

            <section className="admin-crud__card">
              <h4>Inventario actual</h4>
              {products.slice(0, 12).map((p) => (
                <div className="admin-crud__row" key={p.id}>
                  <div className="admin-crud__row-title">{p.nombre}</div>
                  <div className="admin-crud__meta">Categoria: {p.categoria || 'Sin categoria'} | Stock: {p.stock ?? 0} | ${p.precio}</div>
                </div>
              ))}
            </section>
          </>
        )}

        {activeTab === 'categorias' && (
          <>
            <section className="admin-crud__card">
              <h4>Crear categoria</h4>
              <div className="admin-crud__grid">
                <input className="admin-crud__input" placeholder="Nombre" value={categoryForm.nombre} onChange={(e) => setCategoryForm((c) => ({ ...c, nombre: e.target.value }))} />
                <input className="admin-crud__input" placeholder="URL imagen" value={categoryForm.imagenUrl} onChange={(e) => setCategoryForm((c) => ({ ...c, imagenUrl: e.target.value }))} />
              </div>
              <textarea className="admin-crud__textarea" placeholder="Descripcion" value={categoryForm.descripcion} onChange={(e) => setCategoryForm((c) => ({ ...c, descripcion: e.target.value }))} />
              <div className="admin-crud__actions">
                <button className="admin-crud__btn primary" type="button" onClick={handleCreateCategory}>Crear</button>
              </div>
            </section>

            <section className="admin-crud__card">
              <h4>Editar o eliminar categoria</h4>
              <select className="admin-crud__select" value={selectedCategoryId} onChange={(e) => setSelectedCategoryId(e.target.value)}>
                <option value="">Selecciona categoria</option>
                {categories.map((c) => (
                  <option key={c.id || c.Id_Categoria} value={c.id || c.Id_Categoria}>{c.nombre || c.Nombre}</option>
                ))}
              </select>
              <div className="admin-crud__actions">
                <button className="admin-crud__btn warning" type="button" onClick={handleUpdateCategory}>Actualizar</button>
                <button className="admin-crud__btn danger" type="button" onClick={handleDeleteCategory}>Eliminar</button>
              </div>
            </section>

            <section className="admin-crud__card">
              <h4>Listado de categorias</h4>
              {categories.map((c) => (
                <div className="admin-crud__row" key={c.id || c.Id_Categoria}>
                  <div className="admin-crud__row-title">{c.nombre || c.Nombre}</div>
                  <div className="admin-crud__meta">ID: {c.id || c.Id_Categoria}</div>
                </div>
              ))}
            </section>
          </>
        )}

        {activeTab === 'usuarios' && (
          <>
            <section className="admin-crud__card">
              <h4>Crear usuario</h4>
              <div className="admin-crud__grid">
                <input className="admin-crud__input" placeholder="Nombre" value={userForm.nombre} onChange={(e) => setUserForm((u) => ({ ...u, nombre: e.target.value }))} />
                <input className="admin-crud__input" placeholder="Apellido paterno" value={userForm.apellidoPaterno} onChange={(e) => setUserForm((u) => ({ ...u, apellidoPaterno: e.target.value }))} />
                <input className="admin-crud__input" placeholder="Apellido materno" value={userForm.apellidoMaterno} onChange={(e) => setUserForm((u) => ({ ...u, apellidoMaterno: e.target.value }))} />
                <input className="admin-crud__input" placeholder="Telefono" value={userForm.telefono} onChange={(e) => setUserForm((u) => ({ ...u, telefono: e.target.value }))} />
                <input className="admin-crud__input" placeholder="Correo" type="email" value={userForm.correo} onChange={(e) => setUserForm((u) => ({ ...u, correo: e.target.value }))} />
                <select className="admin-crud__select" value={userForm.rol} onChange={(e) => setUserForm((u) => ({ ...u, rol: e.target.value }))}>
                  <option value="usuario">Usuario</option>
                  <option value="admin">Admin</option>
                  <option value="superusuario">Superusuario</option>
                </select>
              </div>
              <input className="admin-crud__input" placeholder="Contrasena" type="password" value={userForm.contrasena} onChange={(e) => setUserForm((u) => ({ ...u, contrasena: e.target.value }))} />
              <div className="admin-crud__actions">
                <button className="admin-crud__btn primary" type="button" onClick={handleCreateUser}>Crear</button>
              </div>
            </section>

            <section className="admin-crud__card">
              <h4>Editar o eliminar usuario</h4>
              <select className="admin-crud__select" value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)}>
                <option value="">Selecciona usuario</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.nombre} ({u.correo})</option>
                ))}
              </select>
              <p className="admin-crud__meta">Para cambiar contrasena, escribe una nueva; si lo dejas vacio, no se modifica.</p>
              <div className="admin-crud__actions">
                <button className="admin-crud__btn warning" type="button" onClick={handleUpdateUser}>Actualizar</button>
                <button className="admin-crud__btn danger" type="button" onClick={handleDeleteUser} disabled={currentRole !== 'superusuario'}>Eliminar</button>
              </div>
              {currentRole !== 'superusuario' ? (
                <p className="admin-crud__meta">Solo un superusuario puede eliminar cualquier tipo de usuario.</p>
              ) : null}
            </section>

            <section className="admin-crud__card">
              <h4>Listado de usuarios</h4>
              {users.slice(0, 20).map((u) => (
                <div className="admin-crud__row" key={u.id}>
                  <div className="admin-crud__row-title">{u.nombre} {u.apellidoPaterno}</div>
                  <div className="admin-crud__meta">{u.correo} | Rol: {String(u.rol || '').toLowerCase()}</div>
                </div>
              ))}
            </section>
          </>
        )}
      </div>
    </aside>
  );
}
