import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import './AddTodo.css';

const AddTodo = ({ onAdd }) => {
  const formik = useFormik({
    initialValues: {
      title: '',
      desc: '',
    },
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
    onSubmit: (values, { resetForm }) => {
      onAdd(values.title.trim(), values.desc.trim());
      resetForm();
    },
  });

  return (
    <form className="todo-form" onSubmit={formik.handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Enter title..."
        className={`todo-input ${formik.touched.title && formik.errors.title ? 'input-error' : ''}`}
        value={formik.values.title}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched.title && formik.errors.title && (
        <p className="error-text">{formik.errors.title}</p>
      )}

      <textarea
        name="desc"
        placeholder="Enter description..."
        className={`todo-input ${formik.touched.desc && formik.errors.desc ? 'input-error' : ''}`}
        value={formik.values.desc}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched.desc && formik.errors.desc && (
        <p className="error-text">{formik.errors.desc}</p>
      )}

      <button type="submit" className="todo-btn">Add</button>
    </form>
  );
};

export default AddTodo;
