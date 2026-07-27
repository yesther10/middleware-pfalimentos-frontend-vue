/**
 * Punto de entrada de la aplicación Vue 3.
 * Inicializa Pinia, Vue Router y monta la aplicación.
 * Restaura la sesión de autenticación desde localStorage al iniciar.
 */
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import App from './App.vue';
import router from './router';
import { useAuthStore } from './stores/auth';
import { useColorModeStore } from './stores/colorMode';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);

// Restore auth session before mounting
const authStore = useAuthStore();
authStore.check();

// Init color mode
const colorModeStore = useColorModeStore();
colorModeStore.init();

app.use(router);
app.use(Antd);

app.mount('#app');
