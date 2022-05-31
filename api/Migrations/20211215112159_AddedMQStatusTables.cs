using Microsoft.EntityFrameworkCore.Migrations;

namespace AirQuality.Migrations
{
    public partial class AddedMQStatusTables : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "RobotBaseMqStatuss",
                columns: table => new
                {
                    id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    robot_id = table.Column<string>(type: "TEXT", nullable: true),
                    battery_percentage = table.Column<float>(type: "REAL", nullable: false),
                    is_localization_enabled = table.Column<bool>(type: "INTEGER", nullable: false),
                    is_dc_in = table.Column<bool>(type: "INTEGER", nullable: false),
                    is_charging = table.Column<bool>(type: "INTEGER", nullable: false),
                    board_temperature = table.Column<float>(type: "REAL", nullable: false),
                    localization_quality = table.Column<float>(type: "REAL", nullable: false),
                    is_map_building_enabled = table.Column<bool>(type: "INTEGER", nullable: false),
                    CreatedTime = table.Column<long>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RobotBaseMqStatuss", x => x.id);
                    table.ForeignKey(
                        name: "FK_RobotBaseMqStatuss_Robots_robot_id",
                        column: x => x.robot_id,
                        principalTable: "Robots",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "RobotDispenserMqStatuss",
                columns: table => new
                {
                    id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    robot_id = table.Column<string>(type: "TEXT", nullable: true),
                    cmd = table.Column<string>(type: "TEXT", nullable: true),
                    val = table.Column<float>(type: "REAL", nullable: false),
                    CreatedTime = table.Column<long>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RobotDispenserMqStatuss", x => x.id);
                    table.ForeignKey(
                        name: "FK_RobotDispenserMqStatuss_Robots_robot_id",
                        column: x => x.robot_id,
                        principalTable: "Robots",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_RobotBaseMqStatuss_robot_id",
                table: "RobotBaseMqStatuss",
                column: "robot_id");

            migrationBuilder.CreateIndex(
                name: "IX_RobotDispenserMqStatuss_robot_id",
                table: "RobotDispenserMqStatuss",
                column: "robot_id");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "RobotBaseMqStatuss");

            migrationBuilder.DropTable(
                name: "RobotDispenserMqStatuss");
        }
    }
}
