using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace EMSBackend.Migrations
{
    /// <inheritdoc />
    public partial class AddShiftModule : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            

            migrationBuilder.CreateTable(
                name: "ShiftMasters",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    ShiftNo = table.Column<string>(type: "text", nullable: false),
                    ShiftDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    ShiftStartTime = table.Column<TimeSpan>(type: "interval", nullable: false),
                    ShiftEndTime = table.Column<TimeSpan>(type: "interval", nullable: false),
                    ZoneId = table.Column<long>(type: "bigint", nullable: false),
                    Remarks = table.Column<string>(type: "text", nullable: true),
                    Status = table.Column<string>(type: "text", nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ShiftMasters", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ShiftOfficerMappings",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    ShiftId = table.Column<long>(type: "bigint", nullable: false),
                    OfficerId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ShiftOfficerMappings", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ShiftOfficerMappings_ShiftMasters_ShiftId",
                        column: x => x.ShiftId,
                        principalTable: "ShiftMasters",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ShiftVehicleMappings",
                columns: table => new
                {
                    Id = table.Column<long>(type: "bigint", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    ShiftId = table.Column<long>(type: "bigint", nullable: false),
                    VehicleId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ShiftVehicleMappings", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ShiftVehicleMappings_ShiftMasters_ShiftId",
                        column: x => x.ShiftId,
                        principalTable: "ShiftMasters",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ShiftOfficerMappings_ShiftId",
                table: "ShiftOfficerMappings",
                column: "ShiftId");

            migrationBuilder.CreateIndex(
                name: "IX_ShiftVehicleMappings_ShiftId",
                table: "ShiftVehicleMappings",
                column: "ShiftId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ShiftOfficerMappings");

            migrationBuilder.DropTable(
                name: "ShiftVehicleMappings");

            migrationBuilder.DropTable(
                name: "ShiftMasters");

        
        }
    }
}
