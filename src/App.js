import { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
  });
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedData({ ...formData });
  };

  return (
    <main className="app-shell">
      <header>
        <h1>Lab Week 10 &mdash; Data Entry Form</h1>
      </header>

      <section className="form-section">
        <form className="entry-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Jane Doe"
                required
              />
            </div>
          </div>

          <label htmlFor="address">Address</label>
          <input
            id="address"
            name="address"
            type="text"
            value={formData.address}
            onChange={handleChange}
            placeholder="123 Main St"
            required
          />

          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
            placeholder="Toronto"
            required
          />

          <label htmlFor="province">Province</label>
          <select
            id="province"
            name="province"
            value={formData.province}
            onChange={handleChange}
            required
          >
            <option value="">Select a province</option>
            <option value="Alberta">Alberta</option>
            <option value="British Columbia">British Columbia</option>
            <option value="Manitoba">Manitoba</option>
            <option value="New Brunswick">New Brunswick</option>
            <option value="Newfoundland and Labrador">Newfoundland and Labrador</option>
            <option value="Nova Scotia">Nova Scotia</option>
            <option value="Ontario">Ontario</option>
            <option value="Prince Edward Island">Prince Edward Island</option>
            <option value="Quebec">Quebec</option>
            <option value="Saskatchewan">Saskatchewan</option>
            <option value="Northwest Territories">Northwest Territories</option>
            <option value="Nunavut">Nunavut</option>
            <option value="Yukon">Yukon</option>
          </select>

          <label htmlFor="postalCode">Postal Code</label>
          <input
            id="postalCode"
            name="postalCode"
            type="text"
            value={formData.postalCode}
            onChange={handleChange}
            placeholder="A1A 1A1"
            required
          />

          <button type="submit" className="submit-button">
            Submit
          </button>
        </form>
      </section>

      {submittedData && (
        <section className="summary" aria-live="polite">
          <h2>Submitted Information</h2>
          <dl>
            <div>
              <dt>Email:</dt>
              <dd>{submittedData.email}</dd>
            </div>
            <div>
              <dt>Full Name:</dt>
              <dd>{submittedData.fullName}</dd>
            </div>
            <div>
              <dt>Address:</dt>
              <dd>{submittedData.address}</dd>
            </div>
            <div>
              <dt>City:</dt>
              <dd>{submittedData.city}</dd>
            </div>
            <div>
              <dt>Province:</dt>
              <dd>{submittedData.province}</dd>
            </div>
            <div>
              <dt>Postal Code:</dt>
              <dd>{submittedData.postalCode}</dd>
            </div>
          </dl>
        </section>
      )}
    </main>
  );
}

export default App;