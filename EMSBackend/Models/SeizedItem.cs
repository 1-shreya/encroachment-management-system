using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EMSBackend.Models
{
    public class SeizedItem
        {
                public int Id { get; set; }

                        [Required]
                                public string ItemName { get; set; } = string.Empty;

                                        public string? ImagePath { get; set; }

                                                public string? Remark { get; set; }

                                                        public int EncroachmentId { get; set; }

                                                                [ForeignKey("EncroachmentId")]
                                                                        public Encroachment Encroachment { get; set; }
                                                                            }
                                                                            }