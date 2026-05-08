import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [isLogin, setIsLogin] = useState(false)
  const [isRegister, setIsRegister] = useState(true)

  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
  })

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  })

  const [passwords, setPasswords] = useState([])

  const [formData, setFormData] = useState({
    website: '',
    username: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState({})
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    const savedPasswords = JSON.parse(localStorage.getItem('passwords')) || []
    setPasswords(savedPasswords)

    const loggedIn = localStorage.getItem('loggedIn')
    if (loggedIn === 'true') {
      setIsLogin(true)
    }
  }, [])

  const handleRegister = (e) => {
    e.preventDefault()

    localStorage.setItem('user', JSON.stringify(registerData))

    alert('Registration Successful')

    setRegisterData({
      username: '',
      email: '',
      password: '',
    })

    setIsRegister(false)
  }
  const handleLogin = (e) => {
    e.preventDefault()

    const user = JSON.parse(localStorage.getItem('user'))

    if (
      user?.email === loginData.email &&
      user?.password === loginData.password
    ) {
      setIsLogin(true)
      localStorage.setItem('loggedIn', 'true')
      alert('Login Successful')
    } else {
      alert('Invalid Credentials')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('loggedIn')
    setIsLogin(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    }

  const savePassword = () => {
    if (!formData.website || !formData.username || !formData.password) {
      alert('Please fill all fields')
      return
    }

    if (editId) {
      const updated = passwords.map((item) =>
        item.id === editId ? { ...formData, id: editId } : item
      )

      setPasswords(updated)
      localStorage.setItem('passwords', JSON.stringify(updated))
      setEditId(null)
      alert('Password Updated')
    } else {
      const newPassword = {
        id: Date.now(),
        ...formData,
      }

      const updatedPasswords = [...passwords, newPassword]
      setPasswords(updatedPasswords)
      localStorage.setItem('passwords', JSON.stringify(updatedPasswords))

      alert('Password Saved')
      }

    setFormData({
      website: '',
      username: '',
      password: '',
    })
  }

  const deletePassword = (id) => {
    const confirmDelete = window.confirm('Delete this password?')

    if (confirmDelete) {
      const filtered = passwords.filter((item) => item.id !== id)
      setPasswords(filtered)
      localStorage.setItem('passwords', JSON.stringify(filtered))
    }
  }

  const editPassword = (item) => {
    setFormData(item)
    setEditId(item.id)
  }

  const copyPassword = (password) => {
    navigator.clipboard.writeText(password)
    alert('Password Copied')
    }

  const togglePassword = (id) => {
    setShowPassword({
      ...showPassword,
      [id]: !showPassword[id],
    })
  }

  if (!isLogin) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h1>Password Manager</h1>

          {isRegister ? (
            <form onSubmit={handleRegister}>
              <h2>Register</h2>

              <input
                type="text"
                placeholder="Username"
                value={registerData.username}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    username: e.target.value,
                  })
                  }
                required
              />

              <input
                type="email"
                placeholder="Email"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    email: e.target.value,
                  })
                }
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    password: e.target.value,
                  })
                }
                required
              />
              <button type="submit">Register</button>

              <p>
                Already have an account?
                <span onClick={() => setIsRegister(false)}> Login</span>
              </p>
            </form>
          ) : (
            <form onSubmit={handleLogin}>
              <h2>Login</h2>

              <input
                type="email"
                placeholder="Email"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({
                    ...loginData,
                    email: e.target.value,
                  })
                }
                required
              />
 <input
                type="password"
                placeholder="Password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({
                    ...loginData,
                    password: e.target.value,
                  })
                }
                required
              />

              <button type="submit">Login</button>

              <p>
                Don't have an account?
                <span onClick={() => setIsRegister(true)}> Register</span>
              </p>
            </form>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="container">
      <div className="header">
        <h1>Password Manager</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="form-container">
        <input
          type="text"
          name="website"
          placeholder="Website"
          value={formData.website}
          onChange={handleChange}
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button onClick={savePassword}>
          {editId ? 'Update Password' : 'Save Password'}
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Website</th>
              <th>Username</th>
              <th>Password</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {passwords.length > 0 ? (
              passwords.map((item) => (
                <tr key={item.id}>
                  <td>{item.website}</td>
                  <td>{item.username}</td>
                  <td>
                    {showPassword[item.id]
                      ? item.password
                      : '*'.repeat(item.password.length)}
                  </td>

                  <td className="actions">
                    <button onClick={() => togglePassword(item.id)}>
                      {showPassword[item.id] ? 'Hide' : 'Show'}
                    </button>

                    <button onClick={() => copyPassword(item.password)}>
                      Copy
                    </button>

                    <button onClick={() => editPassword(item)}>
                      Edit
                    </button>
                    <button onClick={() => deletePassword(item.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No Passwords Saved</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App