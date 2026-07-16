using System.ComponentModel.DataAnnotations;

namespace EMSBackend.Models
{
    public class ReleaseItem
    {
        public int Id { get; set; }

        [Required]
        public int EncroachmentId { get; set; }

        public string ApplicationNumber { get; set; } = string.Empty;

        public DateTime ReleaseDate { get; set; } = DateTime.UtcNow;

        public decimal Fees { get; set; }

        public string ReleaseStatus { get; set; } = "Pending";
    }
}