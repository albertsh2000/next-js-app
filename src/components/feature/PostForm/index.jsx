"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { createPost } from "@/lib/api";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import InputField from "@/components/ui/InputField";
import FileInputWithPreview from "@/components/ui/FileInputWithPreview";
import styles from "./PostForm.module.css";

const formSchema = z.object({
  userName: z.string().min(1, "Имя пользователя не может быть пустым"),
  userFile: z
    .any()
    .refine((f) => f instanceof File, { message: "Файл обязателен" }),
});

export default function PostForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userName: "",
      userFile: undefined,
    },
  });

  const onSubmit = async (data) => {
    const formPayload = {
      title: data.userName,
      body: "File uploaded.",
    };

    try {
      await createPost(formPayload);
      toast.success("Пост успешно создан");
      reset();
      setImagePreview("");
      setIsOpen(false);
    } catch (err) {
      toast.error("Ошибка при создании поста. Попробуйте снова.");
    }
  };

  const handleFileSelect = (file) => {
    setValue("userFile", file, { shouldValidate: true });
    setImagePreview(file ? URL.createObjectURL(file) : "");
  };

  return (
    <>
      <Button
        variant="primary"
        onClick={() => setIsOpen(true)}
        aria-label="Открыть форму для создания поста"
      >
        Открыть форму
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        aria-labelledby="modal-title"
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          aria-describedby="form-description"
        >
          <h2 id="modal-title" className={styles.modalTitle}>
            Создать пост
          </h2>
          <p id="form-description">
            Заполните форму ниже, чтобы создать новый пост.
          </p>

          <InputField
            label="Имя пользователя"
            id="userName"
            type="text"
            {...register("userName")}
            error={errors.userName?.message}
          />

          <FileInputWithPreview
            label="Выберите файл"
            id="fileInput"
            file={watch("userFile")}
            setFile={handleFileSelect}
            imagePreview={imagePreview}
            setImagePreview={setImagePreview}
            error={errors.userFile?.message}
          />

          <div className={styles.formActions}>
            <Button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitBtn}
            >
              {isSubmitting ? "Отправка..." : "Отправить"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
