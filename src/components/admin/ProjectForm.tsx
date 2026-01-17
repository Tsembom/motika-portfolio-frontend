import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import { useAdminCategories } from "../../hooks/useAdminCategories";
import type { Project } from "../../types";

interface ProjectFormData {
  title: string;
  category: string;
  description: string;
  fullDescription?: string;
  client?: string;
  year: string;
  services: string[];
  isPublished: boolean;
  sortOrder: number;
}

interface ProjectFormProps {
  project?: Project;
  onSubmit: (data: ProjectFormData, coverImage?: File, images?: File[]) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const FALLBACK_CATEGORIES = ["Branding", "Editorial", "Digital", "Packaging"];

export const ProjectForm: React.FC<ProjectFormProps> = ({
  project,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  // Fetch categories dynamically
  const { data: categoriesData, isLoading: categoriesLoading } =
    useAdminCategories();

  // Get categories from API or fallback to default
  const availableCategories = categoriesData?.data.categories
    ? categoriesData.data.categories
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((cat) => cat.name)
    : FALLBACK_CATEGORIES;
  const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(
    project?.coverImage || null
  );
  const [imagesPreviews, setImagesPreviews] = useState<string[]>(
    project?.images || []
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setValue,
  } = useForm<ProjectFormData>({
    mode: "onChange",
    defaultValues: {
      title: project?.title || "",
      category: project?.category || availableCategories[0] || "Branding",
      description: project?.description || "",
      fullDescription: project?.fullDescription || "",
      client: project?.client || "",
      year: project?.year || new Date().getFullYear().toString(),
      services: project?.services || [],
      isPublished: project?.isPublished || false,
      sortOrder: project?.sortOrder || 0,
    },
  });

  const handleCoverImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setCoverImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImageFiles(files);

    // Create previews
    const previews: string[] = [];
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        previews.push(e.target?.result as string);
        if (previews.length === files.length) {
          setImagesPreviews(previews);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleServicesChange = (service: string, checked: boolean) => {
    const currentServices = watch("services") || [];
    if (checked) {
      setValue("services", [...currentServices, service]);
    } else {
      setValue(
        "services",
        currentServices.filter((s) => s !== service)
      );
    }
  };

  const onFormSubmit = (data: ProjectFormData) => {
    onSubmit(
      data,
      coverImageFile || undefined,
      imageFiles.length > 0 ? imageFiles : undefined
    );
  };

  const commonServices = [
    "Brand Identity",
    "Logo Design",
    "Web Design",
    "Print Design",
    "Packaging Design",
    "Art Direction",
    "Photography",
    "Illustration",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gray-900 rounded-lg border border-gray-800 p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-light text-white">
          {project ? "Edit Project" : "Create New Project"}
        </h2>
        <Button onClick={onCancel} variant="outline" size="sm">
          Cancel
        </Button>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Project Title *
            </label>
            <input
              type="text"
              id="title"
              {...register("title", {
                required: "Title is required",
                maxLength: {
                  value: 100,
                  message: "Title must be less than 100 characters",
                },
              })}
              className={`w-full px-4 py-3 bg-transparent border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 transition-colors ${
                errors.title
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-gray-600 focus:border-yellow-500 focus:ring-yellow-500"
              }`}
              placeholder="Enter project title"
              disabled={isLoading}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-400">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Category *
            </label>
            <select
              id="category"
              {...register("category", { required: "Category is required" })}
              className={`w-full px-4 py-3 bg-gray-800 border rounded-lg text-white focus:outline-none focus:ring-1 transition-colors ${
                errors.category
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-gray-600 focus:border-yellow-500 focus:ring-yellow-500"
              }`}
              disabled={isLoading || categoriesLoading}
            >
              {categoriesLoading ? (
                <option>Loading categories...</option>
              ) : (
                availableCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))
              )}
            </select>
            {errors.category && (
              <p className="mt-1 text-sm text-red-400">
                {errors.category.message}
              </p>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Short Description *
          </label>
          <textarea
            id="description"
            rows={3}
            {...register("description", {
              required: "Description is required",
              maxLength: {
                value: 500,
                message: "Description must be less than 500 characters",
              },
            })}
            className={`w-full px-4 py-3 bg-transparent border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 transition-colors resize-none ${
              errors.description
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : "border-gray-600 focus:border-yellow-500 focus:ring-yellow-500"
            }`}
            placeholder="Brief description of the project"
            disabled={isLoading}
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-400">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Full Description */}
        <div>
          <label
            htmlFor="fullDescription"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Full Description
          </label>
          <textarea
            id="fullDescription"
            rows={5}
            {...register("fullDescription", {
              maxLength: {
                value: 2000,
                message: "Full description must be less than 2000 characters",
              },
            })}
            className={`w-full px-4 py-3 bg-transparent border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 transition-colors resize-none ${
              errors.fullDescription
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : "border-gray-600 focus:border-yellow-500 focus:ring-yellow-500"
            }`}
            placeholder="Detailed description of the project (optional)"
            disabled={isLoading}
          />
          {errors.fullDescription && (
            <p className="mt-1 text-sm text-red-400">
              {errors.fullDescription.message}
            </p>
          )}
        </div>

        {/* Client and Year */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="client"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Client
            </label>
            <input
              type="text"
              id="client"
              {...register("client", {
                maxLength: {
                  value: 100,
                  message: "Client name must be less than 100 characters",
                },
              })}
              className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-colors"
              placeholder="Client name (optional)"
              disabled={isLoading}
            />
            {errors.client && (
              <p className="mt-1 text-sm text-red-400">
                {errors.client.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="year"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Year *
            </label>
            <input
              type="text"
              id="year"
              {...register("year", {
                required: "Year is required",
                pattern: {
                  value: /^\d{4}$/,
                  message: "Year must be a 4-digit number",
                },
              })}
              className={`w-full px-4 py-3 bg-transparent border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 transition-colors ${
                errors.year
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                  : "border-gray-600 focus:border-yellow-500 focus:ring-yellow-500"
              }`}
              placeholder="2024"
              disabled={isLoading}
            />
            {errors.year && (
              <p className="mt-1 text-sm text-red-400">{errors.year.message}</p>
            )}
          </div>
        </div>

        {/* Services */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Services
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {commonServices.map((service) => (
              <label key={service} className="flex items-center">
                <input
                  type="checkbox"
                  checked={watch("services")?.includes(service) || false}
                  onChange={(e) =>
                    handleServicesChange(service, e.target.checked)
                  }
                  className="mr-2 rounded border-gray-600 bg-gray-800 text-yellow-500 focus:ring-yellow-500"
                  disabled={isLoading}
                />
                <span className="text-sm text-gray-300">{service}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Cover Image */}
        <div>
          <label
            htmlFor="coverImage"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Cover Image {!project && "*"}
          </label>
          <input
            type="file"
            id="coverImage"
            accept="image/*"
            onChange={handleCoverImageChange}
            className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-600 file:text-white hover:file:bg-yellow-700"
            disabled={isLoading}
          />
          {coverImagePreview && (
            <div className="mt-4">
              <img
                src={coverImagePreview}
                alt="Cover preview"
                className="w-32 h-32 object-cover rounded-lg border border-gray-600"
              />
            </div>
          )}
        </div>

        {/* Additional Images */}
        <div>
          <label
            htmlFor="images"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Additional Images
          </label>
          <input
            type="file"
            id="images"
            accept="image/*"
            multiple
            onChange={handleImagesChange}
            className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-600 file:text-white hover:file:bg-yellow-700"
            disabled={isLoading}
          />
          {imagesPreviews.length > 0 && (
            <div className="mt-4 grid grid-cols-4 gap-4">
              {imagesPreviews.map((preview, index) => (
                <img
                  key={index}
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="w-20 h-20 object-cover rounded-lg border border-gray-600"
                />
              ))}
            </div>
          )}
        </div>

        {/* Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="sortOrder"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Sort Order
            </label>
            <input
              type="number"
              id="sortOrder"
              {...register("sortOrder", {
                min: { value: 0, message: "Sort order must be 0 or greater" },
              })}
              className="w-full px-4 py-3 bg-transparent border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-yellow-500 focus:outline-none focus:ring-1 focus:ring-yellow-500 transition-colors"
              placeholder="0"
              disabled={isLoading}
            />
            {errors.sortOrder && (
              <p className="mt-1 text-sm text-red-400">
                {errors.sortOrder.message}
              </p>
            )}
          </div>

          <div className="flex items-center">
            <label className="flex items-center">
              <input
                type="checkbox"
                {...register("isPublished")}
                className="mr-2 rounded border-gray-600 bg-gray-800 text-yellow-500 focus:ring-yellow-500"
                disabled={isLoading}
              />
              <span className="text-sm text-gray-300">Publish immediately</span>
            </label>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-800">
          <Button
            type="button"
            onClick={onCancel}
            variant="outline"
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={!isValid || isLoading}
            className="bg-yellow-600 hover:bg-yellow-700"
          >
            {isLoading ? (
              <div className="flex items-center">
                <LoadingSpinner size="sm" />
                <span className="ml-2">
                  {project ? "Updating..." : "Creating..."}
                </span>
              </div>
            ) : project ? (
              "Update Project"
            ) : (
              "Create Project"
            )}
          </Button>
        </div>
      </form>
    </motion.div>
  );
};
