# 餐饮管理系统前端

这是一个基于React和TypeScript开发的前端练习案例。

## 项目简介

该案例提供餐品浏览、搜索和购物车管理功能，帮助用户方便地查看菜单、搜索餐品并管理购物车。

## 技术栈

- React 18+
- TypeScript
- Vite
- CSS Modules
- Context API + useReducer

## 核心功能

- 餐品列表展示
- 实时搜索功能
- 购物车管理（添加商品、查看详情、清空购物车）
- 响应式设计

## 快速开始

### 安装依赖
```bash
npm install
```

### 运行项目
```bash
npm run dev
```

### 构建项目
```bash
npm run build
```

## 项目结构

```
src/
├── components/    # React组件
├── data/          # 数据文件
├── store/         # 状态管理
├── App.tsx        # 应用主组件
└── main.tsx       # 入口文件
```

## 使用说明

1. 在首页浏览餐品列表
2. 使用搜索框查找特定餐品
3. 点击餐品卡片上的按钮添加到购物车
4. 点击右下角购物车图标查看详情
5. 在购物车详情页可清空购物车
6. 可点击购物车去结算
