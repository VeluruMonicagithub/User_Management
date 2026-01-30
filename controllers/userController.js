const supabase = require('../config/supabase');
const bcrypt = require('bcryptjs');

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, age, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await supabase
      .from('users')
      .insert([{ name, email, password: hashedPassword, age, role }])
      .select();

    if (error) {
      if (error.code === '23505') return res.status(400).json({ error: "Email already exists" });
      return res.status(400).json({ error: error.message });
    }
    res.status(201).json(data[0]);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

exports.getUsers = async (req, res) => {
  const { data, error } = await supabase.from('users').select('*');
  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json(data);
};

exports.getUserById = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
  
  if (error || !data) return res.status(404).json({ error: "User not found" });
  res.status(200).json(data);
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from('users')
    .update(req.body)
    .eq('id', id)
    .select();

  if (error) return res.status(400).json({ error: error.message });
  if (data.length === 0) return res.status(404).json({ error: "User not found" });
  res.status(200).json(data[0]);
};

exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  const { error } = await supabase.from('users').delete().eq('id', id);

  if (error) return res.status(400).json({ error: error.message });
  res.status(200).json({ message: "User deleted successfully" });
};