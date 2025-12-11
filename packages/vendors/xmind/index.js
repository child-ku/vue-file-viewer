// XMind文件渲染器
import JSZip from 'jszip'

export default async function renderXMind(buffer, target) {
  try {
    // 解压XMind文件
    const zip = new JSZip()
    const zipContent = await zip.loadAsync(buffer)
    
    // 获取主内容文件
    const contentFile = zipContent.files['content.xml']
    if (!contentFile) {
      throw new Error('XMind文件格式不正确，找不到content.xml')
    }
    
    // 读取XML内容
    const xmlContent = await contentFile.async('string')
    
    // 简单解析XML并生成HTML
    const html = generateXMindHTML(xmlContent)
    
    // 渲染到目标元素
    target.innerHTML = html
    
    return { $el: target }
  } catch (error) {
    console.error('XMind文件渲染失败:', error)
    target.innerHTML = `<div style="padding: 20px; color: #f44336; font-family: sans-serif;">
      <h3>XMind文件渲染失败</h3>
      <p>错误信息: ${error.message}</p>
    </div>`
    return { $el: target }
  }
}

function generateXMindHTML(xmlContent) {
  // 简单解析XML并生成HTML
  const parser = new DOMParser()
  const xmlDoc = parser.parseFromString(xmlContent, 'text/xml')
  
  // 获取根节点
  const rootNode = xmlDoc.querySelector('topic[structure-class="root"]')
  if (!rootNode) {
    return `<div style="padding: 20px; font-family: sans-serif;">
      <h3>XMind文件解析失败</h3>
      <p>无法找到根节点</p>
    </div>`
  }
  
  // 生成HTML结构
  const titleText = rootNode.querySelector('title text')
  const title = titleText ? titleText.textContent : '未命名脑图'
  
  return `<div style="padding: 20px; font-family: sans-serif;">
    <h2 style="color: #2196F3; margin-bottom: 20px;">${title}</h2>
    <div style="border-left: 2px solid #2196F3; padding-left: 20px;">
      ${generateNodeHTML(rootNode)}
    </div>
  </div>`
}

function generateNodeHTML(node) {
  const titleText = node.querySelector('title text')
  const title = titleText ? titleText.textContent : '无标题'
  const children = node.querySelectorAll('children topic')
  
  let html = `<div style="margin: 10px 0; padding: 10px; background-color: #f5f5f5; border-radius: 4px;">
    <h3 style="color: #333; margin: 0; font-size: 16px;">${title}</h3>
  </div>`
  
  if (children.length > 0) {
    html += `<div style="border-left: 2px solid #607D8B; padding-left: 20px; margin-left: 10px;">`
    children.forEach(child => {
      html += generateNodeHTML(child)
    })
    html += `</div>`
  }
  
  return html
}
