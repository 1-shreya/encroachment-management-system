using System.ComponentModel.DataAnnotations;

namespace EMSBackend.DTOs
{
    public class CreateSeizedItemDto
    {
        [Required]
        public string ItemName { get; set; } = string.Empty;

        public string? ImagePath { get; set; }

        public string? Remark { get; set; }

        [Required]
        public int EncroachmentId { get; set; }
    }
}