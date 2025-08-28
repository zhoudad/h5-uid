import path from 'node:path'
import fs from 'node:fs'
import fg from 'fast-glob'

interface PageInfo {
  name: string
  path: string
  component: string
}

/**
 * 扫描 pages 目录生成路由配置
 * @param pagesDir pages 目录路径
 * @returns 路由配置数组
 */
export function generateRoutesFromPages(pagesDir = 'src/pages'): PageInfo[] {
  const pagesPath = path.resolve(process.cwd(), pagesDir)
  const pageDirs = fg.sync('**/*.vue', {
    cwd: pagesPath,
    onlyFiles: true,
    ignore: ['**/components/**', '**/__tests__/**'],
  })

  return pageDirs.map((filePath) => {
    const dirname = path.dirname(filePath)
    const name =
      dirname === '.' ? path.basename(filePath, '.vue') : dirname.split(path.sep).join('-')

    const routePath =
      dirname === '.'
        ? `/${path.basename(filePath, '.vue')}`
        : `/${dirname.split(path.sep).join('/')}`

    return {
      name: name.toLowerCase(),
      path: routePath.toLowerCase(),
      component: `@/pages/${filePath}`,
    }
  })
}

/**
 * 生成路由配置文件
 * @param outputPath 输出文件路径
 */
export function generateRouterConfig(outputPath = 'src/router/routes.ts') {
  const routes = generateRoutesFromPages()
  const content = `// 自动生成的路由配置 - ${new Date().toISOString()}
import type { RouteRecordRaw } from 'vue-router'

export const dynamicRoutes: RouteRecordRaw[] = [
${routes
  .map(
    (route) => `  {
    name: '${route.name}',
    path: '${route.path}/:id',
    component: () => import('${route.component}')
  }`,
  )
  .join(',\n')}
]

export default dynamicRoutes
`

  fs.writeFileSync(path.resolve(process.cwd(), outputPath), content)
  console.log(`✅ 路由配置已生成: ${outputPath}`)
}
// 调用函数
generateRouterConfig()
