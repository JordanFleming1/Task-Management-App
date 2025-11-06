import React, { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { useTaskContext } from '../context';

/**
 * QuickTaskForm - A simple form component that demonstrates 
 * using the Context API to add tasks
 */
export const QuickTaskForm: React.FC = () => {
  const { addTask, state } = useTaskContext();
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    try {
      setIsSubmitting(true);
      
      // Add task using Context API
      addTask({
        title: title.trim(),
        description: '',
        priority: 'medium'
      });

      // Reset form
      setTitle('');
      setShowSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error adding task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mb-4">
      <Card.Header className="bg-success text-white">
        <Card.Title className="mb-0">
          ⚡ Quick Add Task
        </Card.Title>
      </Card.Header>
      <Card.Body>
        {showSuccess && (
          <Alert variant="success" dismissible onClose={() => setShowSuccess(false)}>
            ✅ Task added successfully!
          </Alert>
        )}
        
        {state.error && (
          <Alert variant="danger">
            ❌ Error: {state.error}
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <div className="d-flex gap-2">
            <Form.Control
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
              className="flex-grow-1"
              autoFocus
            />
            <Button 
              type="submit" 
              variant="success"
              disabled={!title.trim() || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-1" />
                  Adding...
                </>
              ) : (
                '+ Add'
              )}
            </Button>
          </div>
          <Form.Text className="text-muted">
            Press Enter or click Add to create a new task
          </Form.Text>
        </Form>
      </Card.Body>
    </Card>
  );
};