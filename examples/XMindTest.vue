<template>
  <div style="padding: 20px; font-family: sans-serif;">
    <h1>XMind文件查看器测试</h1>
    <div style="margin-bottom: 20px;">
      <input type="file" @change="handleFileChange" accept=".xmind" />
    </div>
    <div style="height: 600px; border: 1px solid #ccc; border-radius: 4px;">
      <VueFileViewer 
        v-if="file"
        :fileUrl="file"
        :shoHead="false"
      />
    </div>
    <div style="margin-top: 20px;">
      <h3>测试说明</h3>
      <p>1. 点击上面的文件选择按钮，选择一个XMind文件</p>
      <p>2. 文件将在下面的区域中渲染</p>
      <p>3. 您可以使用缩放按钮来调整显示比例</p>
    </div>
  </div>
</template>

<script>
import VueFileViewer from '../packages/index.vue'

export default {
  name: 'XMindTest',
  components: {
    VueFileViewer
  },
  data() {
    return {
      file: null
    }
  },
  methods: {
    handleFileChange(event) {
      const file = event.target.files[0]
      if (file) {
        this.file = file
      }
    }
  }
}
</script>