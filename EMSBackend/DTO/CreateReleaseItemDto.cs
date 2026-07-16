using System.ComponentModel.DataAnnotations;

namespace EMSBackend.DTOs
{
    public class CreateReleaseItemDto
    {
        [Required]
        public int EncroachmentId { get; set; }
    }
}