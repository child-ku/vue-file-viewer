const JSZip = require('./node_modules/jszip');
const fs = require('fs');

// 创建一个新的ZIP文件
const zip = new JSZip();

// 添加content.xml文件
const contentXml = `<?xml version="1.0" encoding="UTF-8"?>
<xmap-content xmlns="urn:xmind:xmap:xmlns:content:2.0" xmlns:fo="http://www.w3.org/1999/XSL/Format" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:xlink="http://www.w3.org/1999/xlink">
  <sheet id="root" title="示例思维导图">
    <topic id="central" title="中心主题">
      <topic id="topic1" title="主题1">
        <topic id="topic1_1" title="主题1.1"/>
        <topic id="topic1_2" title="主题1.2"/>
      </topic>
      <topic id="topic2" title="主题2">
        <topic id="topic2_1" title="主题2.1"/>
        <topic id="topic2_2" title="主题2.2"/>
      </topic>
      <topic id="topic3" title="主题3">
        <topic id="topic3_1" title="主题3.1"/>
        <topic id="topic3_2" title="主题3.2"/>
      </topic>
    </topic>
  </sheet>
</xmap-content>`;

zip.file('content.xml', contentXml);

// 添加metadata.xml文件
const metadataXml = `<?xml version="1.0" encoding="UTF-8"?>
<metadata xmlns="urn:xmind:xmap:xmlns:metadata:2.0">
  <creator>XMind 8 Update 10</creator>
  <created>2023-01-01T00:00:00Z</created>
  <modified>2023-01-01T00:00:00Z</modified>
</metadata>`;

zip.file('metadata.xml', metadataXml);

// 添加styles.xml文件
const stylesXml = `<?xml version="1.0" encoding="UTF-8"?>
<xmap-styles xmlns="urn:xmind:xmap:xmlns:style:2.0" xmlns:fo="http://www.w3.org/1999/XSL/Format" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:xlink="http://www.w3.org/1999/xlink">
  <default-styles>
    <topic-style id="central">
      <properties>
        <property name="shape">rounded-rectangle</property>
        <property name="line-color">#333333</property>
        <property name="line-width">2</property>
        <property name="fill-color">#FFFFFF</property>
        <property name="font-family">Microsoft YaHei</property>
        <property name="font-size">18</property>
        <property name="font-weight">bold</property>
      </properties>
    </topic-style>
    <topic-style id="main">
      <properties>
        <property name="shape">rounded-rectangle</property>
        <property name="line-color">#333333</property>
        <property name="line-width">1</property>
        <property name="fill-color">#FFFFFF</property>
        <property name="font-family">Microsoft YaHei</property>
        <property name="font-size">14</property>
      </properties>
    </topic-style>
    <topic-style id="sub">
      <properties>
        <property name="shape">rounded-rectangle</property>
        <property name="line-color">#666666</property>
        <property name="line-width">1</property>
        <property name="fill-color">#FFFFFF</property>
        <property name="font-family">Microsoft YaHei</property>
        <property name="font-size">12</property>
      </properties>
    </topic-style>
  </default-styles>
</xmap-styles>`;

zip.file('styles.xml', stylesXml);

// 生成ZIP文件
zip.generateNodeStream({type:'nodebuffer',streamFiles:true})
  .pipe(fs.createWriteStream('public/fileTest/example.xmind'))
  .on('finish', function () {
    console.log('示例XMind文件已生成到public/fileTest/example.xmind');
  })
  .on('error', function (err) {
    console.error('生成XMind文件失败:', err);
  });