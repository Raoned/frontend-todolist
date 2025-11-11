<template>
  <div id="app-container">
    <h1>Task List</h1>

    <form @submit.prevent="handleAddTask" class="task-form">
      <input
        type="text"
        v-model="newTaskTitle"
        placeholder="O que precisa ser feito?"
      />
      <button type="submit">Adicionar</button>
    </form>

    <ul class="task-list">
      <li v-for="task in tasks" :key="task.id" :class="{ completed: task.completed }">
        <input
          type="checkbox"
          :checked="task.completed"
          @change="handleToggleTask(task)"
        />
        <span>{{ task.title }}</span>
        <button @click="handleDeleteTask(task.id)" class="delete-btn">X</button>
      </li>
    </ul>
  </div>
</template>

<script>
// Importamos nosso serviço de API
import api from './services/api';

export default {
  name: 'App',
  data() {
    return {
      tasks: [], // Array para armazenar as tarefas vindas do backend
      newTaskTitle: '', // Controlado pelo v-model do input
    };
  },
  methods: {
    // 1. Buscar tarefas do backend
    async fetchTasks() {
      try {
        const response = await api.getTasks();
        this.tasks = response.data; // Atualiza o array 'tasks'
      } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
      }
    },

    // 2. Adicionar nova tarefa
    async handleAddTask() {
      if (!this.newTaskTitle.trim()) return; // Não adiciona se estiver vazio
      try {
        const response = await api.addTask(this.newTaskTitle);
        this.tasks.push(response.data); // Adiciona a nova tarefa na lista
        this.newTaskTitle = ''; // Limpa o input
      } catch (error) {
        console.error('Erro ao adicionar tarefa:', error);
      }
    },

    // 3. Marcar como completa/incompleta
    async handleToggleTask(task) {
      try {
        const newStatus = !task.completed;
        const updatedTask = await api.updateTask(task.id, newStatus);
        // Atualiza a tarefa na lista local
        const index = this.tasks.findIndex(t => t.id === task.id);
        this.tasks[index].completed = updatedTask.data.completed;
      } catch (error) {
        console.error('Erro ao atualizar tarefa:', error);
      }
    },

    // 4. Deletar tarefa
    async handleDeleteTask(id) {
      try {
        await api.deleteTask(id);
        // Remove a tarefa da lista local
        this.tasks = this.tasks.filter(t => t.id !== id);
      } catch (error) {
        console.error('Erro ao deletar tarefa:', error);
      }
    },
  },
  // 'mounted' é um "lifecycle hook" do Vue.
  // Ele roda assim que o componente é "montado" (exibido na tela).
  mounted() {
    this.fetchTasks(); // Busca as tarefas iniciais quando a página carrega
  },
};
</script>

<style>
/* Adicionando um estilo básico para a aplicação */
body {
  font-family: Arial, sans-serif;
  background-color: #f4f4f4;
  display: flex;
  justify-content: center;
  padding-top: 50px;
}

#app-container {
  width: 500px;
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.task-form {
  display: flex;
  margin-bottom: 20px;
}
.task-form input {
  flex: 1;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.task-form button {
  padding: 10px 15px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-left: 10px;
}

.task-list {
  list-style: none;
  padding: 0;
}
.task-list li {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}
.task-list li.completed span {
  text-decoration: line-through;
  color: #888;
}
.task-list li span {
  flex: 1;
  margin-left: 10px;
}
.task-list li .delete-btn {
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  cursor: pointer;
  font-weight: bold;
}
</style>