---
layout: post
title: "立嘉展逛展笔记：机器人之外的控制与调试"
description: "看了机器人和自动化设备，也记下几个关于状态、故障恢复和现场维护的问题。"
date: 2026-06-05 22:12:00 +0800
categories: [展会随笔, 智能制造, 工业自动化, 机器人]
permalink: /posts/lijia-intelligent-equipment-expo-2026/
---

6月初整理照片，补记这次逛展。展会是“2026重庆国际工业博览会暨第26届立嘉国际智能装备展览会”，5月28日至31日在重庆国际博览中心举办。

我只做了短暂参观，没有测设备的性能。这里记下现场看到的几类东西，以及我当时想到的问题。

<figure class="figure-portrait">
  <img src="{{ '/assets/images/lijia-2026/01-chongqing-expo-center.jpg' | relative_url }}" alt="重庆国际博览中心 N2 馆入口">
  <figcaption>重庆国际博览中心 N2 馆入口。</figcaption>
</figure>

## 自动化展区

<figure class="figure-portrait">
  <img src="{{ '/assets/images/lijia-2026/02-automation-hall.jpg' | relative_url }}" alt="工业自动化展区与信捷电气展台">
  <figcaption>工业自动化展区。</figcaption>
</figure>

PLC、伺服、传感器、工控机和上位机软件放在同一个展区里，看得出一套设备背后有多少接口要接。平时写程序时，我容易把“收到输入、发出指令”当成一件简单的事；到了设备现场，就会想到采样、通信延迟和执行器状态到底由谁确认。

如果传感器没有数据，界面显示什么？指令发出后没有动作，是重试、报警，还是停机等待？这些问题在演示顺利时不显眼，调试时却绕不过去。

## 宇树展台

<figure class="figure-portrait">
  <img src="{{ '/assets/images/lijia-2026/03-unitree-robot.jpg' | relative_url }}" alt="宇树展台的人形与四足机器人">
  <figcaption>宇树机器人展台。照片记录当时所见，不据此判断具体型号的性能。</figcaption>
</figure>

人形和四足机器人很吸引人。我想到的是姿态变化、地面条件和异常停止：它怎样知道动作没有完成，维护人员又怎样查到失败发生在哪里？

现场这点时间不足以回答这些问题。以后再看类似演示，我想多留意操作界面、告警和恢复流程，而不仅是动作本身。

## 工业机械臂

<figure class="figure-portrait">
  <img src="{{ '/assets/images/lijia-2026/04-industrial-robots.jpg' | relative_url }}" alt="工业机器人与相关自动化设备">
  <figcaption>工业机器人及自动化设备展示。</figcaption>
</figure>

机械臂之外还有夹具、工件位置、上下料和安全防护。一个软件流程放到工作站里，需要知道机械运动的范围，也需要处理其他设备还没准备好的情况。

这和我做视觉原型时遇到的问题有相似处：模型返回一个框只是中间结果，还要知道图像是否合格、结果能不能使用、错误时由谁处理。只是工业现场的节拍和故障成本，会把这些问题放大。

## 留下的几个问题

这次没有系统研究某台设备，照片也不能说明长期可靠性。对我比较有用的，是以后做项目时多问几件事：

- 初始化、运行、暂停和故障状态是否能在界面里看清？
- 网络断开或传感器失效后，程序会停在哪里？
- 日志能不能说明故障前发生了什么？
- 换一个维护人员，他能否按记录重新跑起来？

先把这些问题记下来，等自己做的工具遇到相似情况时，再回来对照。

---

照片为本次参观记录，画面中的商标与展陈归相应权利人所有。展会信息参考[重庆市人民政府会展活动预告](https://www.cq.gov.cn/zwgk/zfxxgkml/zdlyxxgk/ggwh/wh/zlyjzyg/202605/t20260522_15695337.html)和[立嘉展官方网站](https://www.ljcwmte.com/)。
