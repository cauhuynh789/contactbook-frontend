<script>
import ContactForm from "@/components/ContactForm.vue";
import ContactService from "@/services/contact.service";

export default {
    components: {
        ContactForm,
    },
    data() {
        return {
            contact: null,
            message: "",
        };
    },
    methods: {
        async getContact(id) {
            try {
                this.contact = await ContactService.get(id);
            } catch (error) {
                console.log(error);
            }
        },
        async updateContact(contact) {
            try {
                await ContactService.update(contact._id, contact);
                this.message = "Đã cập nhật liên hệ.";
            } catch (error) {
                console.log(error);
            }
        },
        async deleteContact() {
            if (!this.contact) return;
            if (confirm("Bạn muốn xóa liên hệ này?")) {
                try {
                    await ContactService.delete(this.contact._id);
                    this.$router.push({ name: "contactbook" });
                } catch (error) {
                    console.log(error);
                }
            }
        },
    },
    mounted() {
        this.getContact(this.$route.params.id);
    },
    watch: {
        "$route.params.id"(newId) {
            this.getContact(newId);
        },
    },
};
</script>

<template>
    <div class="page" v-if="contact">
        <h4>Hiệu chỉnh liên hệ</h4>
        <ContactForm :contact="contact" @submit="updateContact" />
        <button class="btn btn-danger mt-2" @click="deleteContact">
            Xóa liên hệ
        </button>
        <p class="mt-2 text-success" v-if="message">{{ message }}</p>
    </div>
    <p v-else>Đang tải...</p>
</template>
