// Линтер архитектуры FSD 2.1: npm run lint:fsd
import { defineConfig } from "steiger";
import fsd from "@feature-sliced/steiger-plugin";

export default defineConfig([...fsd.configs.recommended]);
