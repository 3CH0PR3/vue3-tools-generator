# 📦 Guía Completa de Empaquetado y Publicación

Esta guía te explica paso a paso cómo empaquetar y publicar tu extensión de VS Code.

---

## 📋 Tabla de Contenidos

1. [Requisitos Previos](#requisitos-previos)
2. [Preparar la Extensión](#preparar-la-extensión)
3. [Empaquetar Localmente](#empaquetar-localmente)
4. [Probar la Extensión](#probar-la-extensión)
5. [Publicar en el Marketplace](#publicar-en-el-marketplace)
6. [Actualizar la Extensión](#actualizar-la-extensión)
7. [Solución de Problemas](#solución-de-problemas)

---

## 🎯 Requisitos Previos

### 1. Instalar vsce (VS Code Extension Manager)

```bash
npm install -g @vscode/vsce
```

### 2. Verificar archivos necesarios

- ✅ `package.json` - Con publisher, version, icon configurados
- ✅ `README.md` - Documentación completa
- ✅ `CHANGELOG.md` - Historial de cambios
- ✅ `LICENSE` - Licencia del proyecto
- ✅ `public/img/icon.png` - Ícono de 128x128 píxeles (o la ruta que uses)
- ✅ `.vscodeignore` - Archivos a excluir del paquete

**Nota sobre el ícono:** Puedes tenerlo en la raíz (`icon.png`) o en una carpeta organizada (`public/img/icon.png`). Solo asegúrate de que la ruta en `package.json` coincida:

```json
{
  "icon": "public/img/icon.png"  // Ruta relativa desde la raíz
}
```

---

## 🔧 Preparar la Extensión

### 1. Verificar package.json

Asegúrate de que estos campos estén correctos:

```json
{
  "name": "vue3-composition-generator",
  "displayName": "Vue 3 Composition API Generator",
  "version": "1.0.0",
  "publisher": "andres-hernandez",
  "icon": "public/img/icon.png",
  "repository": {
    "type": "git",
    "url": "https://github.com/3CH0PR3/vue3-composition-generator"
  }
}
```

### 2. Verificar .vscodeignore

Este archivo controla qué se incluye en el paquete final:

```
# Archivos de desarrollo
.vscode/**
.vscode-test/**
test/**
node_modules/**
.git/**

# Configuración
.gitignore
.editorconfig
eslint.config.mjs
jsconfig.json

# Documentación de desarrollo
PUBLISHING.md
PACKAGING.md
doc/**

# Imágenes grandes innecesarias
public/img/vue.png

# Archivos temporales
*.vsix
.DS_Store
```

**Importante:** 
- ❌ Excluye imágenes grandes que no uses en el README
- ✅ Incluye solo las imágenes necesarias (logo.png, demo.png si las usas)
- ✅ El `icon.png` en la raíz SIEMPRE se incluye automáticamente

### 3. Optimizar el tamaño del paquete

Antes de empaquetar, verifica qué archivos se incluirán:

```bash
vsce ls --tree
```

Esto te mostrará todos los archivos que se empaquetarán.

---

## 📦 Empaquetar Localmente

### Comando básico

```bash
vsce package
```

Esto genera: `vue3-composition-generator-1.0.0.vsix`

### Ver detalles del empaquetado

```bash
vsce package --tree
```

Muestra el árbol de archivos incluidos y el tamaño total.

### Resultado esperado

```
✅ DONE  Packaged: vue3-composition-generator-1.0.0.vsix (34 files, 42.37 KB)
```

**Tamaño recomendado:** Menos de 100 KB es ideal. Si pesa más de 1 MB, revisa qué imágenes o archivos grandes estás incluyendo.

---

## 🧪 Probar la Extensión

### Método 1: Desde VS Code (Recomendado)

1. Abre VS Code
2. Presiona `Ctrl+Shift+P` (Windows/Linux) o `Cmd+Shift+P` (Mac)
3. Escribe: `Extensions: Install from VSIX...`
4. Selecciona el archivo `.vsix` generado
5. Reinicia VS Code si es necesario

### Método 2: Desde la terminal

```bash
code --install-extension vue3-composition-generator-1.0.0.vsix
```

### Método 3: Modo desarrollo (F5)

Durante el desarrollo, puedes probar sin empaquetar:

1. Abre el proyecto en VS Code
2. Presiona `F5`
3. Se abrirá una nueva ventana con la extensión cargada
4. Prueba todas las funcionalidades

### Checklist de pruebas

- [ ] El menú "Vue Tools" aparece al hacer click derecho en carpetas
- [ ] Puedes generar un componente
- [ ] Puedes generar un composable
- [ ] Puedes generar una store (Pinia)
- [ ] Puedes generar un service
- [ ] Puedes generar una route
- [ ] Puedes generar una view
- [ ] Puedes generar un feature completo
- [ ] Los archivos generados tienen el formato correcto
- [ ] No hay errores en la consola de VS Code

---

## 🚀 Publicar en el Marketplace

### Paso 1: Crear cuenta de Publisher

1. Ve a: https://marketplace.visualstudio.com/manage
2. Inicia sesión con tu cuenta de Microsoft/Azure
3. Click en **"Create publisher"**
4. Elige un ID único: `andres-hernandez` (debe coincidir con package.json)
5. Completa los datos del publisher

### Paso 2: Obtener Personal Access Token (PAT)

1. Ve a: https://dev.azure.com/
2. Crea una organización si no tienes una
3. Click en tu foto de perfil (arriba derecha)
4. Selecciona **"Personal access tokens"**
5. Click **"+ New Token"**
6. Configura:
   - **Name**: `VS Code Extensions`
   - **Organization**: All accessible organizations
   - **Expiration**: 90 días (o custom)
   - **Scopes**: Marca **"Marketplace"** → **"Manage"**
7. Click **"Create"**
8. **¡COPIA EL TOKEN INMEDIATAMENTE!** (no lo podrás ver de nuevo)

### Paso 3: Login con vsce

```bash
vsce login andres-hernandez
```

Te pedirá el Personal Access Token. Pégalo y presiona Enter.

### Paso 4: Publicar

```bash
vsce publish
```

O si prefieres publicar directamente con el token:

```bash
vsce publish -p <tu-personal-access-token>
```

### Paso 5: Verificar publicación

1. Espera 5-10 minutos
2. Busca tu extensión en VS Code: `Ctrl+Shift+X`
3. Busca: "Vue 3 Composition API Generator"
4. O visita: https://marketplace.visualstudio.com/items?itemName=andres-hernandez.vue3-composition-generator

---

## 🔄 Actualizar la Extensión

### 1. Hacer cambios en el código

Edita los archivos necesarios.

### 2. Actualizar CHANGELOG.md

```markdown
## [1.0.1] - 2026-05-12

### Fixed
- Corregido bug en generación de componentes

### Added
- Nueva opción para TypeScript
```

### 3. Incrementar versión

**Opción A: Manual**

Edita `package.json`:
```json
{
  "version": "1.0.1"
}
```

**Opción B: Automático con vsce**

```bash
# Patch: 1.0.0 → 1.0.1 (bug fixes)
vsce publish patch

# Minor: 1.0.0 → 1.1.0 (nuevas features)
vsce publish minor

# Major: 1.0.0 → 2.0.0 (breaking changes)
vsce publish major
```

### 4. Publicar actualización

```bash
vsce publish
```

---

## 📊 Comandos Útiles

### Ver información de la extensión

```bash
vsce show andres-hernandez.vue3-composition-generator
```

### Listar archivos que se empaquetarán

```bash
vsce ls
vsce ls --tree  # Con estructura de árbol
```

### Empaquetar sin publicar

```bash
vsce package
```

### Publicar versión específica

```bash
vsce publish 1.0.1
```

### Despublicar (¡CUIDADO!)

```bash
vsce unpublish andres-hernandez.vue3-composition-generator
```

**⚠️ Advertencia:** Despublicar elimina la extensión del marketplace. Solo hazlo si es absolutamente necesario.

---

## 🐛 Solución de Problemas

### Error: "Missing publisher name"

**Solución:** Agrega el campo `publisher` en `package.json`:

```json
{
  "publisher": "andres-hernandez"
}
```

### Error: "Missing icon"

**Solución:** 
1. Verifica que el archivo del ícono exista en la ruta especificada
2. Si está en la raíz, usa:
   ```json
   {
     "icon": "icon.png"
   }
   ```
3. Si está en una carpeta, usa la ruta completa:
   ```json
   {
     "icon": "public/img/icon.png"
   }
   ```
4. El ícono debe ser PNG de al menos 128x128 píxeles

### Error: "Invalid Personal Access Token"

**Solución:**
1. Verifica que el token tenga permisos de **"Marketplace: Manage"**
2. Verifica que el token no haya expirado
3. Crea un nuevo token si es necesario

### Error: "Extension already exists"

**Solución:**
- Cambia el `name` en `package.json`
- O usa un `publisher` diferente
- O contacta al dueño actual si crees que es un error

### El paquete es muy grande (>1 MB)

**Solución:**
1. Revisa qué archivos se están incluyendo:
   ```bash
   vsce ls --tree
   ```
2. Excluye archivos grandes en `.vscodeignore`:
   ```
   public/img/large-image.png
   docs/**
   examples/**
   ```
3. Optimiza imágenes con herramientas como:
   - [TinyPNG](https://tinypng.com/)
   - [ImageOptim](https://imageoptim.com/)
   - [Squoosh](https://squoosh.app/)

### La extensión no aparece en el marketplace

**Solución:**
1. Espera 5-10 minutos después de publicar
2. Verifica en: https://marketplace.visualstudio.com/manage
3. Revisa que no haya errores en la publicación
4. Verifica que el `publisher` exista y esté activo

---

## ✅ Checklist Final Antes de Publicar

- [ ] `package.json` tiene todos los campos correctos
- [ ] `README.md` está completo y bien formateado
- [ ] `CHANGELOG.md` está actualizado
- [ ] `LICENSE` existe
- [ ] `icon.png` existe (128x128 píxeles)
- [ ] `.vscodeignore` excluye archivos innecesarios
- [ ] Has probado la extensión localmente
- [ ] No hay errores en el código
- [ ] El paquete pesa menos de 100 KB (idealmente)
- [ ] Todas las URLs de GitHub son correctas
- [ ] Has creado el Personal Access Token
- [ ] Has creado el publisher en el marketplace

---

## 📚 Recursos Adicionales

- [Documentación oficial de publicación](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
- [Guía de mejores prácticas](https://code.visualstudio.com/api/references/extension-guidelines)
- [Marketplace Publisher Portal](https://marketplace.visualstudio.com/manage)
- [Azure DevOps](https://dev.azure.com/)
- [vsce en npm](https://www.npmjs.com/package/@vscode/vsce)

---

## 🎉 ¡Felicidades!

Si llegaste hasta aquí y publicaste tu extensión, ¡felicidades! 🎊

### Próximos pasos:

1. **Comparte tu extensión:**
   - Twitter/X
   - Reddit (r/vuejs, r/vscode)
   - Dev.to
   - LinkedIn
   - Discord de Vue.js

2. **Pide feedback:**
   - Comparte con amigos y colegas
   - Pide reviews en el marketplace
   - Escucha sugerencias de la comunidad

3. **Mantén la extensión:**
   - Responde issues en GitHub
   - Actualiza regularmente
   - Agrega nuevas features basadas en feedback

---

**¡Buena suerte con tu extensión! 🚀**

