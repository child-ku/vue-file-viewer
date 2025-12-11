const { Workbook, Topic, Marker } = require('xmind-sdk-js');
const fs = require('fs');

// 创建一个新的工作簿
const workbook = new Workbook();

// 创建一个新的sheet
const sheet = workbook.createSheet('示例思维导图', '中心主题');

// 获取根主题
const rootTopic = sheet.getRootTopic();

// 添加子主题
const topic1 = rootTopic.addSubTopic('主题1');
const topic2 = rootTopic.addSubTopic('主题2');
const topic3 = rootTopic.addSubTopic('主题3');

// 添加子主题的子主题
const topic1_1 = topic1.addSubTopic('主题1.1');
const topic1_2 = topic1.addSubTopic('主题1.2');

const topic2_1 = topic2.addSubTopic('主题2.1');
const topic2_2 = topic2.addSubTopic('主题2.2');

const topic3_1 = topic3.addSubTopic('主题3.1');
const topic3_2 = topic3.addSubTopic('主题3.2');

// 保存XMind文件
workbook.save(fs.createWriteStream('./public/fileTest/example.xmind'))
  .then(() => {
    console.log('示例XMind文件已生成到public/fileTest/example.xmind');
  })
  .catch((error) => {
    console.error('生成XMind文件失败:', error);
  });