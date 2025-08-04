// User model (in-memory for now; replace with DB integration as needed)
class User {
  constructor({ id, name, email, password, role }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password; // hashed
    this.role = role; // 'admin', 'manager', 'agent'
  }
}

module.exports = User;