import JSZip from 'jszip'

export default async function renderXmind(buffer, target) {
  try {
    // 解压XMind文件
    const zip = await JSZip.loadAsync(buffer)
    
    // 读取content.xml文件
    const contentXml = await zip.file('content.xml').async('text')
    
    // 手动解析XML（简化版）
    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(contentXml, 'text/xml')
    
    // 获取sheet标题
    const sheetTitle = xmlDoc.querySelector('sheet title').textContent
    
    // 创建一个简单的HTML结构来显示思维导图
    const html = `
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h1>${sheetTitle}</h1>
        <div id="xmind-container"></div>
      </div>
    `
    
    target.innerHTML = html
    
    // 我们可以使用简单的递归函数来构建思维导图的HTML结构
    function buildNode(xmlNode, parentElement) {
      const titleElement = document.createElement('div')
      titleElement.textContent = xmlNode.querySelector('title').textContent
      titleElement.style.fontWeight = 'bold'
      titleElement.style.padding = '5px'
      titleElement.style.backgroundColor = '#f0f0f0'
      titleElement.style.borderRadius = '5px'
      
      const nodeElement = document.createElement('div')
      nodeElement.style.marginLeft = '20px'
      nodeElement.style.marginTop = '10px'
      nodeElement.appendChild(titleElement)
      parentElement.appendChild(nodeElement)
      
      // 递归处理子节点
      const children = xmlNode.querySelectorAll('children topics topic')
      if (children && children.length > 0) {
        const childrenElement = document.createElement('div')
        nodeElement.appendChild(childrenElement)
        children.forEach(child => {
          buildNode(child, childrenElement)
        })
      }
    }
    
    // 从根节点开始构建
    const rootTopic = xmlDoc.querySelector('sheet rootTopic')
    const container = document.getElementById('xmind-container')
    buildNode(rootTopic, container)
    
    // 假装构造一个vue的渲染容器
    return {
      $el: target
    }
  } catch (error) {
    console.error('Failed to render XMind file:', error)
    target.innerHTML = '<div style="padding: 20px; color: red;">无法渲染XMind文件: ' + error.message + '</div>'
    return {
      $el: target
    }
  }
}