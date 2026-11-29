import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css'; 

// campo de contraseña con un ojito dentro del campo para ver u ocultar lo que se escribe
// recibe lo mismo que un input normal (id, value, onChange, placeholder)
export default function CampoContrasena({ id, value, onChange, placeholder }) {
  // true = se ve el texto, false = se ven puntos
  const [visible, setVisible] = useState(false);

  return (
    // position-relative permite poner el ojito encima del campo, a la derecha
    <div className="position-relative">
      <input
        type={visible ? 'text' : 'password'}
        id={id}
        className="form-control"
        style={{ paddingRight: '2.5rem' }} // deja espacio para que el texto no quede debajo del ojito
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {/* type="button" para que no envíe el formulario */}
      <button
        type="button"
        className="btn border-0 bg-transparent position-absolute top-50 end-0 translate-middle-y"
        onClick={() => setVisible(!visible)}
        title={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
      >
        <i className={visible ? 'bi bi-eye-slash' : 'bi bi-eye'}></i>
      </button>
    </div>
  );
}