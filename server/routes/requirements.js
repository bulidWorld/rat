import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// 获取需求列表
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM requirements ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching requirements:', err);
    res.status(500).json({ error: 'Failed to fetch requirements' });
  }
});

// 获取单个需求
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM requirements WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Requirement not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('Error fetching requirement:', err);
    res.status(500).json({ error: 'Failed to fetch requirement' });
  }
});

// 创建需求
router.post('/', async (req, res) => {
  try {
    const { title, description, source, value_description, status, delivery_date, priority, created_by } = req.body;
    
    // 生成需求编号
    const [countResult] = await pool.query('SELECT COUNT(*) as count FROM requirements');
    const count = countResult[0].count;
    const requirement_id = `REQ-${String(count + 1).padStart(3, '0')}`;
    
    const [result] = await pool.query(
      'INSERT INTO requirements (requirement_id, title, description, source, value_description, status, delivery_date, priority, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [requirement_id, title, description, source, value_description, status, delivery_date, priority, created_by]
    );
    
    const [newRequirement] = await pool.query('SELECT * FROM requirements WHERE id = ?', [result.insertId]);
    res.status(201).json(newRequirement[0]);
  } catch (err) {
    console.error('Error creating requirement:', err);
    res.status(500).json({ error: 'Failed to create requirement' });
  }
});

// 更新需求
router.put('/:id', async (req, res) => {
  try {
    const { title, description, source, value_description, status, delivery_date, priority } = req.body;
    
    await pool.query(
      'UPDATE requirements SET title = ?, description = ?, source = ?, value_description = ?, status = ?, delivery_date = ?, priority = ? WHERE id = ?',
      [title, description, source, value_description, status, delivery_date, priority, req.params.id]
    );
    
    const [updatedRequirement] = await pool.query('SELECT * FROM requirements WHERE id = ?', [req.params.id]);
    res.json(updatedRequirement[0]);
  } catch (err) {
    console.error('Error updating requirement:', err);
    res.status(500).json({ error: 'Failed to update requirement' });
  }
});

// 更新需求状态
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    await pool.query('UPDATE requirements SET status = ? WHERE id = ?', [status, req.params.id]);
    
    const [updatedRequirement] = await pool.query('SELECT * FROM requirements WHERE id = ?', [req.params.id]);
    res.json(updatedRequirement[0]);
  } catch (err) {
    console.error('Error updating requirement status:', err);
    res.status(500).json({ error: 'Failed to update requirement status' });
  }
});

// 删除需求
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM requirements WHERE id = ?', [req.params.id]);
    res.status(204).send();
  } catch (err) {
    console.error('Error deleting requirement:', err);
    res.status(500).json({ error: 'Failed to delete requirement' });
  }
});

export default router;