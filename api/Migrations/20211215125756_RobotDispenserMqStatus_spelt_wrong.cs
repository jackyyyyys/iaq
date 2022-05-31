using Microsoft.EntityFrameworkCore.Migrations;

namespace AirQuality.Migrations
{
    public partial class RobotDispenserMqStatus_spelt_wrong : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_RobotDispenserMqStatuss_Robots_robot_id",
                table: "RobotDispenserMqStatuss");

            migrationBuilder.DropPrimaryKey(
                name: "PK_RobotDispenserMqStatuss",
                table: "RobotDispenserMqStatuss");

            migrationBuilder.RenameTable(
                name: "RobotDispenserMqStatuss",
                newName: "RobotDispenserMqStatus");

            migrationBuilder.RenameIndex(
                name: "IX_RobotDispenserMqStatuss_robot_id",
                table: "RobotDispenserMqStatus",
                newName: "IX_RobotDispenserMqStatus_robot_id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_RobotDispenserMqStatus",
                table: "RobotDispenserMqStatus",
                column: "id");

            migrationBuilder.AddForeignKey(
                name: "FK_RobotDispenserMqStatus_Robots_robot_id",
                table: "RobotDispenserMqStatus",
                column: "robot_id",
                principalTable: "Robots",
                principalColumn: "id",
                onDelete: ReferentialAction.Restrict);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_RobotDispenserMqStatus_Robots_robot_id",
                table: "RobotDispenserMqStatus");

            migrationBuilder.DropPrimaryKey(
                name: "PK_RobotDispenserMqStatus",
                table: "RobotDispenserMqStatus");

            migrationBuilder.RenameTable(
                name: "RobotDispenserMqStatus",
                newName: "RobotDispenserMqStatuss");

            migrationBuilder.RenameIndex(
                name: "IX_RobotDispenserMqStatus_robot_id",
                table: "RobotDispenserMqStatuss",
                newName: "IX_RobotDispenserMqStatuss_robot_id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_RobotDispenserMqStatuss",
                table: "RobotDispenserMqStatuss",
                column: "id");

            migrationBuilder.AddForeignKey(
                name: "FK_RobotDispenserMqStatuss_Robots_robot_id",
                table: "RobotDispenserMqStatuss",
                column: "robot_id",
                principalTable: "Robots",
                principalColumn: "id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
