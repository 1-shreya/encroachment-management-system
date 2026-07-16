using System.ComponentModel.DataAnnotations;

namespace EMSBackend.Models
{
    public class Encroachment
    {
        public int Id { get; set; }

        [Required]
        public string ApplicationNumber { get; set; } = string.Empty;
        public string CitizenName { get; set; } = string.Empty;

        public string ShopName { get; set; } = string.Empty;

        public string AadharNumber { get; set; } = string.Empty;

        public string MobileNumber { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public DateTime ActionDate { get; set; } = DateTime.UtcNow;

        public int SeizureCount { get; set; }

        public decimal FineAmount { get; set; }

        public string Status { get; set; } = string.Empty;

        public ICollection<SeizedItem> SeizedItems { get; set; }
    = new List<SeizedItem>();
    }
}