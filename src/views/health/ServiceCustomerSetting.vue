<template>
    <!-- form 表单 -->
    <el-card shadow="never">
        <el-row :gutter="20">
            <el-col :span="15">
                <el-form :inline="true" :model="params" class="demo-form-inline">
                    <el-form-item label="输入昵称">
                        <el-input v-model="params.nickname" placeholder="昵称" clearable />
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="searchBtn" :icon="Search">查询</el-button>
                        <el-button type="warning" @click="resetBtn" :icon="Loading">重置</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
        <el-divider />
        <!-- 表格 -->
        <!-- 表格 -->
        <el-table :data="tableData" style="width: 100% ;color:black;" stripe>
            <el-table-column align="center" type="index" :index="indexMethod" label="序号" width="200" />
            <el-table-column align="center" prop="nickname" label="姓名" width="200" />
            <el-table-column align="center" prop="phoneNumber" label="电话" width="200" />
            <el-table-column align="center" prop="sex" label="性别" width="200">
                <template #default="scope">{{ scope.row.sex == 0 ? '男' : '女' }}</template>
            </el-table-column>
            <el-table-column align="center" prop="email" label="邮箱" width="200" />
            <el-table-column align="center" fixed="right" label="操作" width="220">
                <template #default="scope">
                    <el-button type="success" color="#337ab7" icon="Star" size="small"
                        @click="userToCustomerService(scope.row)">设置服务对象</el-button>
                </template>
            </el-table-column>
        </el-table><br/>
        <!-- 分页插件 -->
        <!-- <div style="margin-top:15px">
            <el-pagination :page-size="page.pageSize" background :current-page="page.currentPag"
                layout=" prev, pager, next" :total="page.total" @current-change="handleCurrentChange" />
        </div><br> -->
        <el-pagination :current-page="pages.curPage" :page-size="pages.pageSize" :page-sizes="[2, 3, 4, 5, 6]"
            :size="size" :disabled="disabled" :background="background" layout="total, sizes, prev, pager, next, jumper"
            :total="pages.total" @size-change="handleSizeChange" @current-change="handleCurrentChange" />
    </el-card>


</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { Check, Delete, Edit, Message, Search, Star, Loading } from '@element-plus/icons-vue'
import { getUserList, findAllUser } from '@/api/userApi.js'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router';

// 路由实例
const router = useRouter();
// 设置服务对象
const userToCustomerService = (row) => {
  // 路由到设置服务对象
  router.push({
    path: "/userToCustomerService",
    query: { userId: row.id, nickName: row.nickname }
  });
};

// 定义表格数据
const tableData = ref([])

//获取用户列表
const getTableData = async () => {
    //发送联请求
    const res = await getUserList(params)
    console.log("后端响应前端 的数据：：：：：", res)
    //判断响应结果
    if (res.flag) {
        tableData.value = res.data.records
        pages.total = res.data.total // 总记录数
        pages.pageSize = res.data.size // 每页显示条数
        pages.curPage = res.data.current // 当前页码
        pages.pagCount = res.data.pages // 总页数
    } else {
        ElMessage.error(res.message)
    }
}

//分页
const pages = reactive({
    total: 0,
    pageSize: 6,
    curPage: 1,
    pagCount: 0
})

// 定义表单数据
const params = reactive({
    nickname: '', // 昵称
    roleId: '2', // 系统角色
    pageSize: "6", // 每页显示多少条
    curPage: "1", // 当前页码
})

// 查询按钮
const searchBtn = () => {
    params.curPage = "1"
    getTableData()
}

// 重置按钮
const resetBtn = () => { 
    params.nickname = ''
    params.curPage = "1"
    getTableData()
}

//当大小改变时的回调
const handleSizeChange = (size) => {
    pages.pageSize = size
    params.pageSize = size
    getTableData()
}
//计算属性 - 分页序号不重复
const handleCurrentChange = (currentPage) => { 
    params.curPage = currentPage
    pages.curPage  = currentPage
    getTableData()
}
//初始化数据
onMounted(() => {
    getTableData()
})


// const tableData = [
//     {
//         date: '2016-05-03',
//         name: 'Tom',
//         address: 'No. 189, Grove St, Los Angeles',
//     },
//     {
//         date: '2016-05-02',
//         name: 'Tom',
//         address: 'No. 189, Grove St, Los Angeles',
//     },
//     {
//         date: '2016-05-04',
//         name: 'Tom',
//         address: 'No. 189, Grove St, Los Angeles',
//     },
//     {
//         date: '2016-05-01',
//         name: 'Tom',
//         address: 'No. 189, Grove St, Los Angeles',
//     },
// ]
</script>

<style lang="scss" scoped></style>