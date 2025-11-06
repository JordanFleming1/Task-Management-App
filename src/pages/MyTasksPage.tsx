import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Modal } from 'react-bootstrap';
import { useAuth0 } from '@auth0/auth0-react';
import { useSearchParams } from 'react-router-dom';
import type { Task, TaskFormData } from '../types/Task';
import { TaskStatus } from '../types/Task';
import { TaskList } from '../components/TaskList';
import { TaskForm } from '../components/TaskForm';
import { TaskDetails } from '../components/TaskDetails';
import { useTaskContext } from '../context';

export const MyTasksPage: React.FC = () => {
  const { user } = useAuth0();
  const [searchParams, setSearchParams] = useSearchParams();
  const { 
    state, 
    addTask, 
    updateTask, 
    deleteTask, 
    updateTaskStatus, 
    clearAllTasks, 
    importTasks, 
    exportTasks 
  } = useTaskContext();
  
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>(undefined);
  const [showTaskDetails, setShowTaskDetails] = useState(false);

  const { tasks } = state;

  // Check if we should auto-open the create form
  useEffect(() => {
    if (searchParams.get('action') === 'create') {
      setShowForm(true);
      // Remove the query parameter after opening the form
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const handleCreateTask = (taskData: TaskFormData) => {
    addTask(taskData);
    setShowForm(false);
  };

  const handleEditTask = (taskData: TaskFormData) => {
    if (!editingTask) return;
    updateTask(editingTask.id, taskData);
    setEditingTask(undefined);
    setShowForm(false);
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
  };

  const handleStatusChange = (id: string, status: TaskStatus) => {
    updateTaskStatus(id, status);
  };

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleViewTask = (task: Task) => {
    setSelectedTask(task);
    setShowTaskDetails(true);
  };

  const handleCloseTaskDetails = () => {
    setShowTaskDetails(false);
    setSelectedTask(undefined);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(undefined);
  };

  const handleImportTasks = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = e.target?.result as string;
        const importedTaskData = JSON.parse(result);
        importTasks(importedTaskData);
        alert(`Successfully imported ${importedTaskData.length} tasks!`);
      } catch (error) {
        alert('Error importing tasks. Please check the file format.');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-vh-100 bg-light pt-5">
      <Container className="py-4">
        {/* Page Header */}
        <Row className="mb-4">
          <Col>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="display-5 fw-bold text-primary mb-2">
                  📝 My Tasks
                </h1>
                <p className="lead text-muted">
                  Manage and organize your tasks, {user?.given_name || user?.name?.split(' ')[0] || 'User'}
                </p>
              </div>
              <div className="d-flex gap-2">
                <Button 
                  variant="success" 
                  size="lg"
                  onClick={() => setShowForm(true)}
                  disabled={showForm}
                >
                  ➕ New Task
                </Button>
                
                <Button 
                  variant="outline-primary" 
                  size="lg"
                  onClick={exportTasks}
                  disabled={tasks.length === 0}
                >
                  📤 Export
                </Button>
                
                <Button 
                  variant="outline-secondary" 
                  size="lg"
                  onClick={() => document.getElementById('import-file')?.click()}
                >
                  📥 Import
                </Button>
                <input
                  id="import-file"
                  type="file"
                  accept=".json"
                  style={{ display: 'none' }}
                  onChange={handleImportTasks}
                />
                
                {tasks.length > 0 && (
                  <Button 
                    variant="outline-danger" 
                    size="lg"
                    onClick={clearAllTasks}
                  >
                    🗑️ Clear All
                  </Button>
                )}
              </div>
            </div>
          </Col>
        </Row>

        {/* Task List */}
        <Row>
          <Col>
            <TaskList
              tasks={tasks}
              onEdit={handleEditClick}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
              onView={handleViewTask}
            />
          </Col>
        </Row>

        {/* Task Form Modal */}
        <Modal 
          show={showForm} 
          onHide={handleCancelForm}
          size="lg"
          centered
        >
          <Modal.Body className="p-0">
            <TaskForm
              task={editingTask}
              onSubmit={editingTask ? handleEditTask : handleCreateTask}
              onCancel={handleCancelForm}
              isEditing={!!editingTask}
            />
          </Modal.Body>
        </Modal>

        {/* Task Details Modal */}
        <TaskDetails
          task={selectedTask || null}
          show={showTaskDetails}
          onHide={handleCloseTaskDetails}
          onEdit={(task) => {
            handleCloseTaskDetails();
            handleEditClick(task);
          }}
          onDelete={(taskId) => {
            handleCloseTaskDetails();
            handleDeleteTask(taskId);
          }}
          onStatusChange={handleStatusChange}
        />
      </Container>
    </div>
  );
};