import Swal from "sweetalert2";

export const confirmDelete = async (
  title = "Delete Project?",
  text = "This action cannot be undone." 
  
) => {
  const result = await Swal.fire({
    title,
    text,
    icon: "warning",

    showCancelButton: true,

    confirmButtonColor: "#4f46e5",
    cancelButtonColor: "#ef4444",

    confirmButtonText: "Yes, Delete",
    cancelButtonText: "Cancel",

    reverseButtons: true,

    focusCancel: true,
  });

  return result.isConfirmed;
};