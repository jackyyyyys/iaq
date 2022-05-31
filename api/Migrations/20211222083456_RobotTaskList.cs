using Microsoft.EntityFrameworkCore.Migrations;

namespace AirQuality.Migrations
{
    public partial class RobotTaskList : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "RobotTaskLists",
                columns: table => new
                {
                    id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    json = table.Column<string>(type: "TEXT", nullable: true),
                    robot_id = table.Column<string>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RobotTaskLists", x => x.id);
                    table.ForeignKey(
                        name: "FK_RobotTaskLists_Robots_robot_id",
                        column: x => x.robot_id,
                        principalTable: "Robots",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_RobotTaskLists_robot_id",
                table: "RobotTaskLists",
                column: "robot_id");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "RobotTaskLists");
        }
    }
}
