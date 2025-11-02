import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import './Todo.css';

const Todo = ({ todo, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: todo.title,
      desc: todo.desc,
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      title: Yup.string()
        .trim()
        .min(3, 'Title must be at least 3 characters')
        .required('Title is required'),
      desc: Yup.string()
        .trim()
        .min(5, 'Description must be at least 5 characters')
        .required('Description is required'),
    }),
    onSubmit: (values) => {
      onUpdate(todo.id, values.title.trim(), values.desc.trim());
      setIsEditing(false);
    },
  });

  return (
    <div className="todo-item">
      {isEditing ? (
        <form onSubmit={formik.handleSubmit} className="edit-form">
          <input
            type="text"
            name="title"
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="edit-input"
          />
          {formik.touched.title && formik.errors.title && (
            <p className="error-text">{formik.errors.title}</p>
          )}

          <textarea
            name="desc"
            value={formik.values.desc}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="edit-input"
          />
          {formik.touched.desc && formik.errors.desc && (
            <p className="error-text">{formik.errors.desc}</p>
          )}

          <button type="submit" className="save-btn">Save</button>
        </form>
      ) : (
        <>
          <div>
            <h3>{todo.title}</h3>
            <p>{todo.desc}</p>
          </div>
          <div className="todo-actions">
            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-btn" onClick={() => onDelete(todo.id)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Todo;
