import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/Button";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import {
  useAdminContacts,
  useUpdateContactStatus,
  useDeleteContact,
} from "../../hooks/useAdminContacts";
import type { ContactSubmission } from "../../types";

const statusColors = {
  new: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  read: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  replied: "bg-green-500/20 text-green-400 border-green-500/30",
  archived: "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

const statusOptions = [
  { value: "all", label: "All Contacts" },
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "replied", label: "Replied" },
  { value: "archived", label: "Archived" },
];

export const ContactsManagement = () => {
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContact, setSelectedContact] =
    useState<ContactSubmission | null>(null);
  const [page, setPage] = useState(1);

  // Fetch contacts
  const { data, isLoading, error } = useAdminContacts({
    page,
    limit: 20,
    status: selectedStatus === "all" ? undefined : selectedStatus,
    search: searchTerm || undefined,
  });

  // Mutations
  const { mutate: updateStatus, isPending: isUpdatingStatus } =
    useUpdateContactStatus();
  const { mutate: deleteContact, isPending: isDeletingContact } =
    useDeleteContact();

  const contacts = data?.data.contacts || [];
  const pagination = data?.data.pagination;

  const handleStatusChange = (contactId: string, newStatus: string) => {
    updateStatus({ id: contactId, status: newStatus });
  };

  const handleDeleteContact = (contactId: string) => {
    if (
      window.confirm("Are you sure you want to delete this contact submission?")
    ) {
      deleteContact(contactId);
      setSelectedContact(null);
    }
  };

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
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
        <div className="text-red-400 mb-4">Failed to load contacts</div>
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
          <h2 className="text-2xl font-light tracking-tight">
            Contact Submissions
          </h2>
          <p className="text-white/60 text-sm">
            {pagination?.totalCount || 0} total submissions
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Status Filter */}
        <div className="flex flex-wrap gap-2">
          {statusOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                setSelectedStatus(option.value);
                setPage(1);
              }}
              className={`px-4 py-2 text-sm font-light tracking-wide transition-all duration-300 border ${
                selectedStatus === option.value
                  ? "bg-[#d4af37] text-black border-[#d4af37]"
                  : "bg-transparent text-white/70 border-white/20 hover:border-[#d4af37] hover:text-[#d4af37]"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            className="w-full px-4 py-2 bg-transparent border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
          />
        </div>
      </div>

      {/* Contacts List */}
      <div className="grid gap-4">
        <AnimatePresence>
          {contacts.map((contact, index) => (
            <motion.div
              key={contact._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition-colors duration-300 cursor-pointer"
              onClick={() => setSelectedContact(contact)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium text-white">{contact.name}</h3>
                    <span
                      className={`px-2 py-1 text-xs font-light border rounded-full ${
                        statusColors[contact.status]
                      }`}
                    >
                      {contact.status}
                    </span>
                  </div>
                  <p className="text-white/70 text-sm mb-2">{contact.email}</p>
                  <p className="text-white/80 font-medium mb-2">
                    {contact.subject}
                  </p>
                  <p className="text-white/60 text-sm line-clamp-2">
                    {contact.message}
                  </p>
                </div>
                <div className="text-right text-sm text-white/50">
                  {formatDate(contact.submittedAt)}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {contacts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📧</div>
            <h3 className="text-xl font-light mb-2">No contacts found</h3>
            <p className="text-white/60">
              {searchTerm || selectedStatus !== "all"
                ? "Try adjusting your filters"
                : "No contact submissions yet"}
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-white/60">
            Showing {(pagination.currentPage - 1) * pagination.limit + 1} to{" "}
            {Math.min(
              pagination.currentPage * pagination.limit,
              pagination.totalCount
            )}{" "}
            of {pagination.totalCount} contacts
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!pagination.hasPrevPage}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!pagination.hasNextPage}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Contact Detail Modal */}
      <AnimatePresence>
        {selectedContact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedContact(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900 border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-light mb-2">
                      {selectedContact.name}
                    </h3>
                    <p className="text-white/70">{selectedContact.email}</p>
                  </div>
                  <button
                    onClick={() => setSelectedContact(null)}
                    className="text-white/60 hover:text-white transition-colors"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Details */}
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-1">
                      Subject
                    </label>
                    <p className="text-white">{selectedContact.subject}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-1">
                      Message
                    </label>
                    <div className="bg-white/5 border border-white/10 p-4">
                      <p className="text-white/90 whitespace-pre-wrap">
                        {selectedContact.message}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="block text-white/60 mb-1">Status</label>
                      <span
                        className={`px-2 py-1 border rounded-full ${
                          statusColors[selectedContact.status]
                        }`}
                      >
                        {selectedContact.status}
                      </span>
                    </div>
                    <div>
                      <label className="block text-white/60 mb-1">
                        Submitted
                      </label>
                      <p className="text-white/80">
                        {formatDate(selectedContact.submittedAt)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  {/* Status Update Buttons */}
                  {["read", "replied", "archived"].map((status) => (
                    <Button
                      key={status}
                      variant="outline"
                      size="sm"
                      disabled={
                        selectedContact.status === status || isUpdatingStatus
                      }
                      onClick={() =>
                        handleStatusChange(selectedContact._id, status)
                      }
                    >
                      Mark as {status}
                    </Button>
                  ))}

                  {/* Email Link */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      window.location.href = `mailto:${selectedContact.email}?subject=Re: ${selectedContact.subject}`;
                    }}
                  >
                    Reply via Email
                  </Button>

                  {/* Delete Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isDeletingContact}
                    onClick={() => handleDeleteContact(selectedContact._id)}
                    className="text-red-400 border-red-400/30 hover:bg-red-500/20"
                  >
                    {isDeletingContact ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
