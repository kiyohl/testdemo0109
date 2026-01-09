<template>
    <el-container class="container">
        <el-aside width="auto" class="aside">
          <Menu></Menu>
        </el-aside>
        <el-container>
            <el-header class="header">
                <Collapse></Collapse>
                <BreadCrumb></BreadCrumb>
            </el-header>
            <el-main class="main">
                <router-view></router-view>
            </el-main>
        </el-container>
    </el-container>
</template>

<script setup lang="ts">
//引入菜单
import Menu from "./Menu.vue";
import Collapse from "./Collapse.vue";
import BreadCrumb from './BreadCrumb.vue' // 引入面包屑

</script>

<style lang="scss" scoped>
.container {
    height: 100%;

    .aside {
        background-color: #3CA2E0 ;
    }

    .header {
        background-color: #81b8e8;
        display: flex;
        align-items: center;
        color: #FFF;
    }

    .main {
        background-color: rgb(250, 251, 251);
    }
}
</style>
