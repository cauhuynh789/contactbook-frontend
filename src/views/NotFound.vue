<template>
    <div class="not-found-page text-center py-5">
        <p class="status-code mb-1">404</p>
        <h1 class="h3 mb-3">Không tìm thấy trang</h1>
        <p class="text-muted mb-4">
            URL bạn truy cập không hợp lệ hoặc trang đã được di chuyển.
        </p>
        <RouterLink class="btn btn-primary" to="/">
            Quay về danh bạ
        </RouterLink>
    </div>
</template>

<style scoped>
.not-found-page {
    min-height: 60vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.status-code {
    font-size: 72px;
    font-weight: 700;
    line-height: 1;
    color: #0d6efd;
}
</style>
