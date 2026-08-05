import {defineConfig} from "vite";
import vue from "@vitejs/plugin-vue";
import bitrix24UIPluginVite from "@bitrix24/b24ui-nuxt/vite";

// https://vitejs.dev/config/
export default defineConfig({
	base: '/hr-app/',
	plugins: [
		vue(),
		bitrix24UIPluginVite({
			colorMode: false,
			colorModeInitialValue: "light",
			colorModeTypeLight: "light",
			colorModeStorageKey: "bitrix24-starter-b24ui-vue",
		}),
	],
});