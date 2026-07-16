using EMSBackend.Models;
using Microsoft.EntityFrameworkCore;

namespace EMSBackend.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Encroachment> Encroachments { get; set; }
        public DbSet<SeizedItem> SeizedItems { get; set; }

        public DbSet<ReleaseItem> ReleaseItems { get; set; }
        public DbSet<Payment> Payments { get; set; }

        public DbSet<ShiftMaster> ShiftMasters { get; set; }

        public DbSet<ShiftOfficerMapping> ShiftOfficerMappings { get; set; }

        public DbSet<ShiftVehicleMapping> ShiftVehicleMappings { get; set; }
        public DbSet<EncroachmentAction> EncroachmentActions { get; set; }
        public DbSet<ShiftAssignment> ShiftAssignments { get; set; }
        public DbSet<Approval> Approvals { get; set; }
        public DbSet<Employee> Employees { get; set; }

        public DbSet<ShiftAssignmentEmployee>ShiftAssignmentEmployees {get;set;} 
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<ShiftOfficerMapping>()
                .HasOne(x => x.ShiftMaster)
                .WithMany(x => x.ShiftOfficers)
                .HasForeignKey(x => x.ShiftId);

            modelBuilder.Entity<ShiftVehicleMapping>()
                .HasOne(x => x.ShiftMaster)
                .WithMany(x => x.ShiftVehicles)
                .HasForeignKey(x => x.ShiftId);
        }

    }
}