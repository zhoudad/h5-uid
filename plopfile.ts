import { nanoid } from 'nanoid'
// import { NodePlopAPI } from 'plop'

export default function (plop: any) {
  const id = nanoid(8)
  plop.setGenerator('simple-page', {
    description: '创建一个带描述的 Vue 页面',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: '请输入页面名称：',
        validate: (value: string) => {
          if (!value) return '页面名称不能为空'
          return true
        },
      },
      {
        type: 'input',
        name: 'description',
        message: '请输入页面描述：',
        default: '这是一个新页面',
      },
    ],
    actions: [
      {
        type: 'add',
        path: `src/pages/${id}/index.vue`,
        templateFile: 'plop-templates/simple-page.hbs',
        data: {
          pageName: '{{name}}',
          pageDescription: '{{description}}',
          id: id,
          createdDate: new Date().toISOString().split('T')[0], // 添加创建日期
        },
      },
    ],
  })
}
