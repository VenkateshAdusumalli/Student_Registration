import { useState } from 'react'
import './App.css'

const initialFormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dob: '',
  gender: '',
  address: '',
  city: '',
  postalCode: '',
  course: '',
  intake: '',
  guardianName: '',
  guardianPhone: '',
  notes: '',
}

const courses = [
  'Bachelor of Computer Science',
  'Bachelor of Business Administration',
  'Bachelor of Design (UX/UI)',
  'Diploma in Data Analytics',
  'Diploma in Web Development',
]

const intakeSessions = ['January 2026', 'May 2026', 'September 2026']

const validateForm = (values) => {
  const errors = {}

  if (!values.firstName.trim()) errors.firstName = 'First name is required'
  if (!values.lastName.trim()) errors.lastName = 'Last name is required'

  if (!values.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required'
  } else if (!/^\+?[0-9\s-]{7,15}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number'
  }

  if (!values.dob) errors.dob = 'Date of birth is required'
  if (!values.gender) errors.gender = 'Select a gender option'

  if (!values.address.trim()) errors.address = 'Address is required'
  if (!values.city.trim()) errors.city = 'City is required'
  if (!values.postalCode.trim()) errors.postalCode = 'Postal code is required'

  if (!values.course) errors.course = 'Select a course'
  if (!values.intake) errors.intake = 'Select an intake session'

  if (!values.guardianName.trim()) errors.guardianName = 'Guardian name is required'
  if (!values.guardianPhone.trim()) {
    errors.guardianPhone = 'Guardian phone is required'
  } else if (!/^\+?[0-9\s-]{7,15}$/.test(values.guardianPhone.trim())) {
    errors.guardianPhone = 'Enter a valid phone number'
  }

  return errors
}

function App() {
  const [formData, setFormData] = useState(initialFormState)
  const [touched, setTouched] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const errors = validateForm(formData)

  const handleChange = (field) => (event) => {
    const value = event.target.value

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    setIsSubmitted(false)

    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }))
  }

  const handleBlur = (field) => () => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (Object.keys(errors).length === 0) {
      setIsSubmitted(true)
    } else {
      const allTouched = Object.keys(formData).reduce((acc, key) => {
        acc[key] = true
        return acc
      }, {})

      setTouched(allTouched)
      setIsSubmitted(false)
    }
  }

  const handleReset = () => {
    setFormData(initialFormState)
    setTouched({})
    setIsSubmitted(false)
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Admissions 2025</p>
        <h1>Student Registration</h1>
        <p className="lead">
          Complete the form to reserve your seat in the upcoming academic intake.
          Our admissions team will review your submission and follow up within two
          business days.
        </p>
      </header>

      <div className="content">
        <aside className="info-panel" aria-label="Registration information">
          <div className="panel-card">
            <h2>Why register now?</h2>
            <p>
              Early registration helps us tailor orientation resources and secure
              your preferred course schedule before classes reach capacity.
            </p>
          </div>

          <div className="panel-card">
            <h3>Document checklist</h3>
            <ul>
              <li>Government-issued photo ID</li>
              <li>Most recent academic transcript</li>
              <li>Proof of residence (utility bill or lease)</li>
              <li>Passport-sized photograph</li>
            </ul>
          </div>

          <div className="panel-card">
            <h3>Need help?</h3>
            <p>
              Reach our admissions desk at{' '}
              <a href="mailto:admissions@campus.edu">admissions@campus.edu</a>{' '}
              or call <a href="tel:+18001234567">+1 (800) 123-4567</a> Monday to
              Friday, 9:00 AM – 5:30 PM.
            </p>
          </div>
        </aside>

        <form
          className="registration-form"
          onSubmit={handleSubmit}
          onReset={handleReset}
          noValidate
        >
          {isSubmitted && (
            <div className="form-feedback" role="status">
              Registration received! We&apos;ll email a confirmation with next
              steps shortly.
            </div>
          )}

          <div className="form-grid">
            <div
              className={`form-field ${
                errors.firstName && touched.firstName ? 'has-error' : ''
              }`}
            >
              <label htmlFor="firstName">
                First name <span aria-hidden="true">*</span>
              </label>
              <input
                id="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleChange('firstName')}
                onBlur={handleBlur('firstName')}
                placeholder="e.g. Priya"
                autoComplete="given-name"
              />
              {errors.firstName && touched.firstName && (
                <p className="error-message">{errors.firstName}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.lastName && touched.lastName ? 'has-error' : ''
              }`}
            >
              <label htmlFor="lastName">
                Last name <span aria-hidden="true">*</span>
              </label>
              <input
                id="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleChange('lastName')}
                onBlur={handleBlur('lastName')}
                placeholder="e.g. Sharma"
                autoComplete="family-name"
              />
              {errors.lastName && touched.lastName && (
                <p className="error-message">{errors.lastName}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.email && touched.email ? 'has-error' : ''
              }`}
            >
              <label htmlFor="email">
                Email address <span aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                onBlur={handleBlur('email')}
                placeholder="you@example.com"
                autoComplete="email"
              />
              {errors.email && touched.email && (
                <p className="error-message">{errors.email}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.phone && touched.phone ? 'has-error' : ''
              }`}
            >
              <label htmlFor="phone">
                Mobile number <span aria-hidden="true">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange('phone')}
                onBlur={handleBlur('phone')}
                placeholder="e.g. +91 98765 43210"
                autoComplete="tel"
              />
              {errors.phone && touched.phone && (
                <p className="error-message">{errors.phone}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.dob && touched.dob ? 'has-error' : ''
              }`}
            >
              <label htmlFor="dob">
                Date of birth <span aria-hidden="true">*</span>
              </label>
              <input
                id="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange('dob')}
                onBlur={handleBlur('dob')}
                autoComplete="bday"
              />
              {errors.dob && touched.dob && (
                <p className="error-message">{errors.dob}</p>
              )}
            </div>

            <fieldset
              className={`form-field full-width ${
                errors.gender && touched.gender ? 'has-error' : ''
              }`}
            >
              <legend>
                Gender <span aria-hidden="true">*</span>
              </legend>
              <div className="radio-group">
                {['Female', 'Male', 'Non-binary', 'Prefer not to say'].map(
                  (option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name="gender"
                        value={option}
                        checked={formData.gender === option}
                        onChange={handleChange('gender')}
                      />
                      <span>{option}</span>
                    </label>
                  )
                )}
              </div>
              {errors.gender && touched.gender && (
                <p className="error-message">{errors.gender}</p>
              )}
            </fieldset>

            <div
              className={`form-field full-width ${
                errors.address && touched.address ? 'has-error' : ''
              }`}
            >
              <label htmlFor="address">
                Address <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="address"
                rows={3}
                value={formData.address}
                onChange={handleChange('address')}
                onBlur={handleBlur('address')}
                placeholder="Street, area, and landmark"
                autoComplete="street-address"
              />
              {errors.address && touched.address && (
                <p className="error-message">{errors.address}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.city && touched.city ? 'has-error' : ''
              }`}
            >
              <label htmlFor="city">
                City <span aria-hidden="true">*</span>
              </label>
              <input
                id="city"
                type="text"
                value={formData.city}
                onChange={handleChange('city')}
                onBlur={handleBlur('city')}
                placeholder="City"
                autoComplete="address-level2"
              />
              {errors.city && touched.city && (
                <p className="error-message">{errors.city}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.postalCode && touched.postalCode ? 'has-error' : ''
              }`}
            >
              <label htmlFor="postalCode">
                Postal code <span aria-hidden="true">*</span>
              </label>
              <input
                id="postalCode"
                type="text"
                value={formData.postalCode}
                onChange={handleChange('postalCode')}
                onBlur={handleBlur('postalCode')}
                placeholder="PIN / ZIP code"
                autoComplete="postal-code"
              />
              {errors.postalCode && touched.postalCode && (
                <p className="error-message">{errors.postalCode}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.course && touched.course ? 'has-error' : ''
              }`}
            >
              <label htmlFor="course">
                Preferred course <span aria-hidden="true">*</span>
              </label>
              <select
                id="course"
                value={formData.course}
                onChange={handleChange('course')}
                onBlur={handleBlur('course')}
              >
                <option value="">Select a course</option>
                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
              {errors.course && touched.course && (
                <p className="error-message">{errors.course}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.intake && touched.intake ? 'has-error' : ''
              }`}
            >
              <label htmlFor="intake">
                Preferred intake <span aria-hidden="true">*</span>
              </label>
              <select
                id="intake"
                value={formData.intake}
                onChange={handleChange('intake')}
                onBlur={handleBlur('intake')}
              >
                <option value="">Select an intake</option>
                {intakeSessions.map((session) => (
                  <option key={session} value={session}>
                    {session}
                  </option>
                ))}
              </select>
              {errors.intake && touched.intake && (
                <p className="error-message">{errors.intake}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.guardianName && touched.guardianName ? 'has-error' : ''
              }`}
            >
              <label htmlFor="guardianName">
                Parent / Guardian name <span aria-hidden="true">*</span>
              </label>
              <input
                id="guardianName"
                type="text"
                value={formData.guardianName}
                onChange={handleChange('guardianName')}
                onBlur={handleBlur('guardianName')}
                placeholder="Primary emergency contact"
              />
              {errors.guardianName && touched.guardianName && (
                <p className="error-message">{errors.guardianName}</p>
              )}
            </div>

            <div
              className={`form-field ${
                errors.guardianPhone && touched.guardianPhone ? 'has-error' : ''
              }`}
            >
              <label htmlFor="guardianPhone">
                Parent / Guardian phone <span aria-hidden="true">*</span>
              </label>
              <input
                id="guardianPhone"
                type="tel"
                value={formData.guardianPhone}
                onChange={handleChange('guardianPhone')}
                onBlur={handleBlur('guardianPhone')}
                placeholder="e.g. +91 98765 12345"
              />
              {errors.guardianPhone && touched.guardianPhone && (
                <p className="error-message">{errors.guardianPhone}</p>
              )}
            </div>

            <div className="form-field full-width">
              <label htmlFor="notes">Additional notes</label>
              <textarea
                id="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange('notes')}
                placeholder="Share goals, accommodations, or questions for our team"
              />
              <p className="helper">Optional</p>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit">Submit application</button>
            <button type="reset" className="secondary">
              Clear form
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default App
