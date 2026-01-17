import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { Button } from "../ui/Button";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import {
  useAdminCategories,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
} from "../../hooks/useAdminCategories";
import type { Category } from "../../types";
import type { CategoryFormData } from "../../services/adminCategoryService";

export const CategoriesManagement = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Fetch categories
  const { data, isLoading, error } = useAdminCategories();

  // Mutations
  const { mutate: createCategory, isPending: isCreatingCategory } =
    useCreateCategory();
  const { mutate: updateCategory, isPending: isUpdatingCategory } =
    useUpdateCategory();
  const { mutate: deleteCategory, isPending: isDeletingCategory } =
    useDeleteCategory();

  const categories = data?.data.categories || [];

  // Form for creating/editing categories
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<CategoryFormData>();

  const onSubmit = (data: CategoryFormData) => {
    if (editingCategory) {
      // Update existing category
      updateCategory(
        { id: editingCategory._id, data },
        {
          onSuccess: () => {
            setEditingCategory(null);
            reset();
          },
        }
      );
    } else {
      // Create new category
      createCategory(data, {
        onSuccess: () => {
          setIsCreating(false);
          reset();
        },
      });
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setIsCreating(true);
    setValue("name", category.name);
    setValue("description", category.description || "");
    setValue("sortOrder", category.sortOrder);
  };

  const handleDelete = (category: Category) => {
    if (
      window.confirm(
        `Are you sure you want to delete the "${category.name}" category? This action cannot be undone.`
      )
    ) {
      deleteCategory(category._id);
    }
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingCategory(null);
    reset();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="text-red-400 mb-4">Failed to load categories</div>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-light tracking-tight">Categories</h2>
          <p className="text-white/60 text-sm">
            Manage project categories ({categories.length} total)
          </p>
        </div>
        <Button
          onClick={() => setIsCreating(true)}
          disabled={isCreating}
          className="bg-[#d4af37] hover:bg-[#b8941f] text-black"
        >
          Add New Category
        </Button>
      </div>

      {/* Create/Edit Form */}
      <AnimatePresence>
        {isCreating && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white/5 border border-white/10 p-6"
          >
            <h3 className="text-lg font-medium mb-4">
              {editingCategory ? "Edit Category" : "Create New Category"}
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    {...register("name", {
                      required: "Category name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters",
                      },
                      maxLength: {
                        value: 50,
                        message: "Name cannot exceed 50 characters",
                      },
                    })}
                    className={`w-full px-4 py-3 bg-transparent border-2 font-light tracking-wide transition-all duration-300 focus:outline-none ${
                      errors.name
                        ? "border-red-500 focus:border-red-400"
                        : "border-white/20 focus:border-[#d4af37] hover:border-white/30"
                    }`}
                    placeholder="e.g., Web Design"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Sort Order Field */}
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    {...register("sortOrder", {
                      valueAsNumber: true,
                      min: {
                        value: 0,
                        message: "Sort order must be 0 or greater",
                      },
                    })}
                    className={`w-full px-4 py-3 bg-transparent border-2 font-light tracking-wide transition-all duration-300 focus:outline-none ${
                      errors.sortOrder
                        ? "border-red-500 focus:border-red-400"
                        : "border-white/20 focus:border-[#d4af37] hover:border-white/30"
                    }`}
                    placeholder="0"
                    defaultValue={0}
                  />
                  {errors.sortOrder && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.sortOrder.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Description Field */}
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Description
                </label>
                <textarea
                  {...register("description", {
                    maxLength: {
                      value: 200,
                      message: "Description cannot exceed 200 characters",
                    },
                  })}
                  rows={3}
                  className={`w-full px-4 py-3 bg-transparent border-2 font-light tracking-wide transition-all duration-300 focus:outline-none resize-none ${
                    errors.description
                      ? "border-red-500 focus:border-red-400"
                      : "border-white/20 focus:border-[#d4af37] hover:border-white/30"
                  }`}
                  placeholder="Optional description for this category..."
                />
                {errors.description && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={isCreatingCategory || isUpdatingCategory}
                  className="bg-[#d4af37] hover:bg-[#b8941f] text-black"
                >
                  {isCreatingCategory || isUpdatingCategory ? (
                    <div className="flex items-center">
                      <LoadingSpinner size="sm" className="mr-2" />
                      {editingCategory ? "Updating..." : "Creating..."}
                    </div>
                  ) : editingCategory ? (
                    "Update Category"
                  ) : (
                    "Create Category"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={isCreatingCategory || isUpdatingCategory}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categories List */}
      <div className="space-y-4">
        {categories.length > 0 ? (
          <div className="grid gap-4">
            {categories
              .sort((a, b) => a.sortOrder - b.sortOrder)
              .map((category, index) => (
                <motion.div
                  key={category._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-medium text-white">
                          {category.name}
                        </h3>
                        <span className="px-2 py-1 text-xs bg-white/10 text-white/70 rounded-full">
                          Order: {category.sortOrder}
                        </span>
                      </div>
                      <p className="text-white/70 text-sm mb-2">
                        Slug:{" "}
                        <code className="bg-white/10 px-2 py-1 rounded text-xs">
                          {category.slug}
                        </code>
                      </p>
                      {category.description && (
                        <p className="text-white/60 text-sm">
                          {category.description}
                        </p>
                      )}
                      <p className="text-white/50 text-xs mt-2">
                        Created:{" "}
                        {new Date(category.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(category)}
                        disabled={isCreating}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(category)}
                        disabled={isDeletingCategory}
                        className="text-red-400 border-red-400/30 hover:bg-red-500/20"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📁</div>
            <h3 className="text-xl font-light mb-2">No categories yet</h3>
            <p className="text-white/60 mb-6">
              Create your first category to organize your projects
            </p>
            <Button
              onClick={() => setIsCreating(true)}
              className="bg-[#d4af37] hover:bg-[#b8941f] text-black"
            >
              Create First Category
            </Button>
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg">
        <div className="flex items-start">
          <div className="text-blue-400 mr-3 mt-0.5">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h4 className="text-blue-400 font-medium mb-1">
              Category Management Tips
            </h4>
            <ul className="text-blue-300/80 text-sm space-y-1">
              <li>• Categories help organize your projects for visitors</li>
              <li>
                • Sort order determines the display order on the public site
              </li>
              <li>• Categories with projects cannot be deleted</li>
              <li>• Slugs are automatically generated from category names</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
