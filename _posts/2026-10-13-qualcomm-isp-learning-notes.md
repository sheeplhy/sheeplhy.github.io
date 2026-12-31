---
layout: post
title: "一次人像调色的 ISP 调试记录"
description: "从户外、室内到夜景，按我实际留下的样张和仿真截图，复盘调色调、降饱和的操作与回查思路。"
date: 2026-09-19 20:11:00 +0800
last_modified_at: 2026-12-30
categories: [Camera, ISP, 图像调试]
permalink: /posts/qualcomm-isp-learning-notes/
---

文件夹里留下两组样张和几张仿真截图，分别拍了楼宇间、屋檐下、室内、咖啡店和夜景。我当时盯的主要是脸：户外有点偏暖，室内的红感也抢眼。改后样张上写着“调色调＋降饱和”。再看草地和暖灯，颜色没有被全部洗掉，这才值得继续往下比。

我没把参数版本和 RAW 一起存下来，现在也说不出色调改了多少。下面按当时留下的图走一遍，哪里能看清、哪里还得补测，就照实写。

## 先把图片排好

第一步是重新排图，不然很容易看反。样张截图的左右取景不同，我把两张截图上下放，左边对左边、右边对右边。仿真截图已经标了“改前 / 改后”，画面构图也一致，我用它来复查修改方向。

看图时我先扫整张，记住人物站在什么光线里，再放大脸颊、额头和颈部，最后缩回去看灰台阶、白墙和绿植。只盯着脸裁图看，背景被调灰了也不容易发现。

## 户外：先找问题，再确认改动有没有伤到背景

楼宇间的样张里，人物、黑衣服、灰色台阶和植物都在同一画面。我先看脸颊的暖红是不是比颈部明显，再看灰台阶有没有带上同样的色偏。这样能先分清“主要是皮肤不舒服”还是“整个画面的色彩基线就不对”。

<figure>
  <img src="{{ '/assets/images/isp-tuning/daylight-baseline.jpg' | relative_url }}" alt="户外人像修改前的两幅不同取景样张">
  <figcaption>修改前的样张。左右取景不同，不是同帧 A/B。</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/images/isp-tuning/daylight-adjusted.jpg' | relative_url }}" alt="截图标注调色调加降饱和后的户外人像样张">
  <figcaption>原截图标注“修改后调色调＋降饱和”。我按同一侧对照上图，不跨左右比较。</figcaption>
</figure>

上下样张里，脸的颜色看着收敛了一些。不过人物大小和站位变了，局部亮度也会跟着变。我没有用这两张图去判断提亮了多少，而是接着看同构图的仿真。

<figure>
  <img src="{{ '/assets/images/isp-tuning/daylight-simulation.jpg' | relative_url }}" alt="楼宇间同构图仿真对比，左改前右改后">
  <figcaption>同一构图，左改前、右改后。脸部暖红感减轻；灰台阶和植物是我回查的参照。</figcaption>
</figure>

这一张里脸的变化更容易确认。我放大看脸颊与额头，再缩回整图看草地是否发灰、台阶是否染色、黑衣服有没有被抬得发浅。如果肤色变好是靠全局降饱和换来的，而植物失去层次，我就不会只凭人脸通过这版。现有截图能说明调整方向，不能证明它已经是最终值。

## 阴影人像：别把偏暗当成偏色一起改

屋檐下的人脸偏暗，背后却是亮楼宇和天空。我看这张时先提醒自己：暗是一件事，红黄感是另一件事。如果边改颜色边抬亮度，看着舒服了也说不清是哪一步起作用。

<figure>
  <img src="{{ '/assets/images/isp-tuning/outdoor-simulation.jpg' | relative_url }}" alt="屋檐下阴影人像同帧仿真对比">
  <figcaption>阴影中的人物与明亮背景。改后黑衣服仍深，背景亮部也基本维持原有关系。</figcaption>
</figure>

这组仿真主要是小幅颜色变化，暗脸没有被明显拉亮。我先看脸与颈部，再看黑衣服和天空，确认“颜色收住”没有被误读成“曝光改善”。如果要继续解决暗脸，我会另开一轮：固定色彩配置，记录曝光时间、增益、人脸测光状态，再比较明暗映射。手里的截图没有这些数据，所以这次不把问题归到 AE 或 GTM。

## 室内：用墙面检查副作用

室内样张的背景比较简单，墙面和顶灯占了很大面积。我先看人脸，再扫一眼墙：脸的红感降了，墙却跟着发青，那这次调整就不算稳。

<figure>
  <img src="{{ '/assets/images/isp-tuning/indoor-baseline.jpg' | relative_url }}" alt="室内调整前的人像样张，左右机位不同">
  <figcaption>室内修改前的两幅样张。左右墙面观感本来就有差别。</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/images/isp-tuning/indoor-adjusted.jpg' | relative_url }}" alt="截图标注调色调加降饱和后的室内样张">
  <figcaption>标注“调色调＋降饱和”的样张。仍按同一侧与上图比较。</figcaption>
</figure>

<figure>
  <img src="{{ '/assets/images/isp-tuning/indoor-simulation.jpg' | relative_url }}" alt="室内同构图人像仿真，左改前右改后">
  <figcaption>同构图仿真。脸部变化不大，墙面和顶灯可用来查整体颜色有没有被带偏。</figcaption>
</figure>

这里的变化比较轻，缩略图几乎看不清。我会在同一显示条件下反复切换相同位置的脸颊、颈部和墙面，再回看整图。墙不是灰卡，灯光和反射也会改变墙色；它只能提醒我有没有明显副作用，不能拿来宣称白平衡精度提升。

## 暖光、夜景：保留现场感

咖啡店里同时有暖灯、木饰面和窗外冷光。我希望脸上的红感缓一点，但不想把整间店调成冷白。看图时我把人脸和木饰面放在一起比较：如果两者一起褪色，说明这次调整可能铺得太宽。

<figure>
  <img src="{{ '/assets/images/isp-tuning/warm-light-simulation.jpg' | relative_url }}" alt="暖光咖啡店同构图仿真对比">
  <figcaption>改后人脸红感稍收，背景仍然偏暖。现场光源的颜色不该被一概消掉。</figcaption>
</figure>

夜景那张更容易误判。黄色灯饰很亮，前景的脸仍暗，放大后暗部颗粒也还在。颜色看着顺一点，不等于降噪完成。

<figure>
  <img src="{{ '/assets/images/isp-tuning/night-simulation.jpg' | relative_url }}" alt="夜景人像及黄色灯饰的同构图仿真对比">
  <figcaption>夜景仿真。这里可以看颜色变化，但单张 JPEG 截图不能验证噪声或时域拖影。</figcaption>
</figure>

要查 ANR，我得固定色彩和明暗配置，拿原始输出比平坦暗部与头发、衣服纹理；要查 TF，还得看连续帧的移动边缘。这些材料目前都没有，我不会把它们写成本次 tuning 的效果。

## 最后拿非人像场景兜底

车库入口没有人脸，只有灰顶棚、白车、绿植和暗部。我把它放在最后看，目的是确认针对肤色的改动有没有把中性物体或植物也明显带偏。

<figure>
  <img src="{{ '/assets/images/isp-tuning/garage-simulation.jpg' | relative_url }}" alt="车库入口非人像场景仿真对比">
  <figcaption>左改前、右改后。整体差别不大，适合作为这次人像调色的非人像回查。</figcaption>
</figure>

这张前后差别不大，至少没有一眼可见的中性色偏移。可惜车库只留了一张，下次还得多拍几处。再动参数时，我会把同一输入、配置版本和输出文件放在同一个目录，标出固定的脸部和背景位置。要是“改了没变化”，先查版本有没有加载、当前模式有没有走到这条处理路径。

这轮图能留下的结果就是：几张人像的暖红感收住了一点，背景没有明显大变。噪声、动态画面和不同设备之间的表现，光靠这些 JPEG 截图看不出来。
