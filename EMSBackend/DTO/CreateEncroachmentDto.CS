using System.ComponentModel.DataAnnotations;

namespace EMSBackend.DTOs
{
    public class CreateEncroachmentDto
    {
         [Required]
        [StringLength(100)]
        public string CitizenName { get; set; }

        [Required]
        [StringLength(100)]
        public string ShopName { get; set; }

        [Required]
        [StringLength(12)]
        [MinLength(12)]
        public string AadharNumber { get; set; }

        [Required]
        [Phone]
        public string MobileNumber { get; set; }

        [Required]
        [StringLength(250)]
        public string Address { get; set; }

        [Range(1, 10)]
        public int SeizureCount { get; set; }
    }
}