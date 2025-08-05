import { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = 'Name is required';
    if (!form.email) errs.email = 'Email is required';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.message) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <main className="container py-5">
      <h1 className="display-5 fw-bold mb-4">Contact Me</h1>
      {submitted && <div className="alert alert-success">Thank you for your message!</div>}
      <form onSubmit={handleSubmit} className="mx-auto bg-white rounded shadow-sm p-4 border border-2" style={{maxWidth: 500}}>
        <div className="mb-3">
          <label className="form-label fw-semibold">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="form-control" />
          {errors.name && <div className="text-danger small">{errors.name}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="form-control" />
          {errors.email && <div className="text-danger small">{errors.email}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label fw-semibold">Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} className="form-control" />
          {errors.message && <div className="text-danger small">{errors.message}</div>}
        </div>
        <button type="submit" className="btn btn-primary">Send</button>
      </form>
    </main>
  );
};

export default Contact;
