/**
 * @param {string} routeName
 * @return {string}
 */
module.exports = function routeTemplate(routeName) {
  return `export default [ // route ${routeName}
  {
    path: '',
    name: '',
    component: () => import('')
  }
]`
};