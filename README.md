# Vue 3 Composition API Generator 🚀

**Boost your Vue 3 development productivity!** Generate components, composables, Pinia stores, services, routes, and complete features instantly with modern Composition API patterns.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![VS Code](https://img.shields.io/badge/VS%20Code-1.80.0+-green.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

## ✨ Features

- 🎯 **Component Generator** - Create Vue 3 SFC with `<script setup>` and SCSS support
- 🔧 **Composable Generator** - Generate reusable composition functions
- 📦 **Pinia Store Generator** - Create type-safe Pinia stores instantly
- 🌐 **Service Generator** - Scaffold API service modules
- 🗺️ **Route Generator** - Generate Vue Router route files
- 📄 **View Generator** - Create page-level Vue components
- 🏗️ **Feature Generator** - Scaffold complete feature modules with organized folder structure
- 🎨 **Modern Patterns** - All templates follow Vue 3 Composition API best practices
- ⚡ **Zero Configuration** - Works out of the box

## 📦 Installation

1. Open VS Code
2. Press `Ctrl+P` / `Cmd+P`
3. Type: `ext install your-publisher-name.vue-tools`
4. Press Enter

Or search for "Vue 3 Composition API Generator" in the Extensions marketplace.

## 🚀 Usage

### Quick Start

Right-click on any folder in your project explorer and select **Vue Tools** from the context menu.

![Context Menu Demo](https://via.placeholder.com/600x300/4FC08D/FFFFFF?text=Right+Click+%3E+Vue+Tools)

### Available Generators

#### 1️⃣ Generate Component

Creates a Vue 3 Single File Component with Composition API.

**Generated structure:**
```
MyComponent/
├── index.vue
└── index.scss
```

**index.vue:**
```vue
<script setup>

</script>

<template>
  <div>

  </div>
</template>

<style lang="scss" scoped>
@import './index.scss';
</style>
```

#### 2️⃣ Generate Composable

Creates a reusable composition function.

**Generated file:** `useMyComposable.js`

```javascript
export function useMyComposable() {

  return {

  };
}
```

#### 3️⃣ Generate Pinia Store

Creates a Pinia store with Composition API syntax.

**Generated file:** `myStore.store.js`

```javascript
import { defineStore } from 'pinia';

export const useMyStoreStore = defineStore('myStore', () => {

  return {

  };
});
```

#### 4️⃣ Generate Service

Creates an API service module.

**Generated file:** `myService.service.js`

```javascript
export const myServiceService = {

}
```

#### 5️⃣ Generate Route

Creates a Vue Router routes file.

**Generated file:** `myRoute.routes.js`

```javascript
export default [
  {
    path: '/',
    name: 'myRoute',
    component: () => import('../myRoute.vue')
  }
]
```

#### 6️⃣ Generate View

Creates a page-level Vue component.

**Generated file:** `MyView.vue`

```vue
<script setup>

</script>

<template>
  <div>
    <!-- MyView -->
  </div>
</template>

<style lang="scss" scoped>

</style>
```

#### 7️⃣ Generate Feature

Creates a complete feature module with organized folder structure.

**Generated structure:**
```
MyFeature/
├── components/
├── composables/
├── router/
├── services/
├── stores/
└── views/
```

Perfect for organizing large-scale applications!

## 🎬 Demo

### Creating a User Management Feature

1. Right-click on `src/features/`
2. Select **Vue Tools > Generate Feature**
3. Enter: `UserManagement`
4. ✅ Complete folder structure created instantly!

### Creating a Component

1. Right-click on `src/components/`
2. Select **Vue Tools > Generate Component**
3. Enter: `UserCard`
4. ✅ Component with SCSS file ready to use!

## 🎯 Best Practices

This extension follows Vue 3 and modern JavaScript best practices:

- ✅ Composition API with `<script setup>`
- ✅ Pinia for state management
- ✅ Modular architecture
- ✅ Separation of concerns
- ✅ SCSS for styling
- ✅ Lazy-loaded routes

## 🛠️ Requirements

- VS Code 1.80.0 or higher
- Vue 3 project (recommended)
- Pinia (for store generation)

## 📝 Extension Settings

This extension works out of the box with no configuration needed!

## 🐛 Known Issues

None at the moment. [Report an issue](https://github.com/3CH0PR3/vue3-composition-generator/issues)

## 🗺️ Roadmap

- [ ] TypeScript support
- [ ] Customizable templates
- [ ] Test file generation
- [ ] Storybook integration
- [ ] More template options

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ⭐ Support

If you find this extension helpful, please:
- ⭐ Star the [GitHub repository](https://github.com/3CH0PR3/vue3-composition-generator)
- 📝 Leave a review on the marketplace
- 🐛 Report bugs or suggest features

## 📧 Contact

- GitHub: [@3CH0PR3](https://github.com/3CH0PR3)
- Issues: [Report here](https://github.com/3CH0PR3/vue3-composition-generator/issues)

---

**Enjoy coding with Vue 3! 🎉**
