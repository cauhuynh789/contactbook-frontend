<script>
export default {
    props: {
        contact: {
            type: Object,
            default: () => ({
                name: "",
                email: "",
                address: "",
                phone: "",
                favorite: false,
            }),
        },
    },
    emits: ["submit"],
    data() {
        return {
            localContact: { ...this.contact },
        };
    },
    watch: {
        contact: {
            handler(newValue) {
                this.localContact = { ...newValue };
            },
            deep: true,
        },
    },
    methods: {
        submitForm() {
            this.$emit("submit", { ...this.localContact });
        },
    },
};
</script>

<template>
    <form @submit.prevent="submitForm">
        <div class="form-group">
            <label for="name">Tên</label>
            <input id="name" v-model="localContact.name" type="text" class="form-control" required />
        </div>
        <div class="form-group">
            <label for="email">E-mail</label>
            <input id="email" v-model="localContact.email" type="email" class="form-control" />
        </div>
        <div class="form-group">
            <label for="phone">Điện thoại</label>
            <input id="phone" v-model="localContact.phone" type="text" class="form-control" />
        </div>
        <div class="form-group">
            <label for="address">Địa chỉ</label>
            <input id="address" v-model="localContact.address" type="text" class="form-control" />
        </div>
        <div class="form-group form-check">
            <input id="favorite" v-model="localContact.favorite" type="checkbox" class="form-check-input" />
            <label class="form-check-label" for="favorite">Liên hệ yêu thích</label>
        </div>
        <button class="btn btn-primary" type="submit">
            Lưu
        </button>
    </form>
</template>
