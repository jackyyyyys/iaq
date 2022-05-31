using Microsoft.EntityFrameworkCore.Migrations;

namespace AirQuality.Migrations
{
    public partial class InitialCreate : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Locations",
                columns: table => new
                {
                    ID = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Locations", x => x.ID);
                });

            migrationBuilder.CreateTable(
                name: "RobotDestinations",
                columns: table => new
                {
                    id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    x = table.Column<float>(type: "REAL", nullable: false),
                    y = table.Column<float>(type: "REAL", nullable: false),
                    destination = table.Column<string>(type: "TEXT", nullable: true),
                    name = table.Column<string>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RobotDestinations", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "RobotPaths",
                columns: table => new
                {
                    id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    path_name = table.Column<string>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RobotPaths", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "Robots",
                columns: table => new
                {
                    id = table.Column<string>(type: "TEXT", nullable: false),
                    name = table.Column<string>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Robots", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    ID = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    Username = table.Column<string>(type: "TEXT", nullable: true),
                    Password = table.Column<string>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.ID);
                });

            migrationBuilder.CreateTable(
                name: "Devices",
                columns: table => new
                {
                    ID = table.Column<string>(type: "TEXT", nullable: false),
                    LocationID = table.Column<int>(type: "INTEGER", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Devices", x => x.ID);
                    table.ForeignKey(
                        name: "FK_Devices_Locations_LocationID",
                        column: x => x.LocationID,
                        principalTable: "Locations",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "RobotPos2Ds",
                columns: table => new
                {
                    id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    destination_id = table.Column<int>(type: "INTEGER", nullable: false),
                    stay_time = table.Column<float>(type: "REAL", nullable: false),
                    disinfection = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RobotPos2Ds", x => x.id);
                    table.ForeignKey(
                        name: "FK_RobotPos2Ds_RobotDestinations_destination_id",
                        column: x => x.destination_id,
                        principalTable: "RobotDestinations",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "RobotTasks",
                columns: table => new
                {
                    id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    cron_expression = table.Column<string>(type: "TEXT", nullable: true),
                    repeat_count = table.Column<int>(type: "INTEGER", nullable: false),
                    robot_id = table.Column<string>(type: "TEXT", nullable: true),
                    path = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RobotTasks", x => x.id);
                    table.ForeignKey(
                        name: "FK_RobotTasks_RobotPaths_path",
                        column: x => x.path,
                        principalTable: "RobotPaths",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_RobotTasks_Robots_robot_id",
                        column: x => x.robot_id,
                        principalTable: "Robots",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "LabReports",
                columns: table => new
                {
                    ID = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    LocationID = table.Column<int>(type: "INTEGER", nullable: false),
                    UserID = table.Column<int>(type: "INTEGER", nullable: false),
                    Name = table.Column<string>(type: "TEXT", nullable: true),
                    Remarks = table.Column<string>(type: "TEXT", nullable: true),
                    BacteriaCount = table.Column<float>(type: "REAL", nullable: false),
                    MoldCount = table.Column<float>(type: "REAL", nullable: false),
                    ReportTime = table.Column<long>(type: "INTEGER", nullable: false),
                    UpdatedTime = table.Column<long>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LabReports", x => x.ID);
                    table.ForeignKey(
                        name: "FK_LabReports_Locations_LocationID",
                        column: x => x.LocationID,
                        principalTable: "Locations",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_LabReports_Users_UserID",
                        column: x => x.UserID,
                        principalTable: "Users",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "SensorRecords",
                columns: table => new
                {
                    ID = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    DeviceID = table.Column<string>(type: "TEXT", nullable: true),
                    Alert = table.Column<int>(type: "INTEGER", nullable: false),
                    PM25 = table.Column<int>(type: "INTEGER", nullable: false),
                    Temperature = table.Column<float>(type: "REAL", nullable: false),
                    RHumidity = table.Column<float>(type: "REAL", nullable: false),
                    VOC = table.Column<int>(type: "INTEGER", nullable: false),
                    CO2 = table.Column<int>(type: "INTEGER", nullable: false),
                    CreatedTime = table.Column<long>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SensorRecords", x => x.ID);
                    table.ForeignKey(
                        name: "FK_SensorRecords_Devices_DeviceID",
                        column: x => x.DeviceID,
                        principalTable: "Devices",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "RobotPos2DJunctionPaths",
                columns: table => new
                {
                    id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    pos2D = table.Column<int>(type: "INTEGER", nullable: false),
                    path = table.Column<int>(type: "INTEGER", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RobotPos2DJunctionPaths", x => x.id);
                    table.ForeignKey(
                        name: "FK_RobotPos2DJunctionPaths_RobotPaths_path",
                        column: x => x.path,
                        principalTable: "RobotPaths",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_RobotPos2DJunctionPaths_RobotPos2Ds_pos2D",
                        column: x => x.pos2D,
                        principalTable: "RobotPos2Ds",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Devices_LocationID",
                table: "Devices",
                column: "LocationID");

            migrationBuilder.CreateIndex(
                name: "IX_LabReports_LocationID",
                table: "LabReports",
                column: "LocationID");

            migrationBuilder.CreateIndex(
                name: "IX_LabReports_UserID",
                table: "LabReports",
                column: "UserID");

            migrationBuilder.CreateIndex(
                name: "IX_RobotPos2DJunctionPaths_path",
                table: "RobotPos2DJunctionPaths",
                column: "path");

            migrationBuilder.CreateIndex(
                name: "IX_RobotPos2DJunctionPaths_pos2D",
                table: "RobotPos2DJunctionPaths",
                column: "pos2D");

            migrationBuilder.CreateIndex(
                name: "IX_RobotPos2Ds_destination_id",
                table: "RobotPos2Ds",
                column: "destination_id");

            migrationBuilder.CreateIndex(
                name: "IX_RobotTasks_path",
                table: "RobotTasks",
                column: "path");

            migrationBuilder.CreateIndex(
                name: "IX_RobotTasks_robot_id",
                table: "RobotTasks",
                column: "robot_id");

            migrationBuilder.CreateIndex(
                name: "IX_SensorRecords_DeviceID",
                table: "SensorRecords",
                column: "DeviceID");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "LabReports");

            migrationBuilder.DropTable(
                name: "RobotPos2DJunctionPaths");

            migrationBuilder.DropTable(
                name: "RobotTasks");

            migrationBuilder.DropTable(
                name: "SensorRecords");

            migrationBuilder.DropTable(
                name: "Users");

            migrationBuilder.DropTable(
                name: "RobotPos2Ds");

            migrationBuilder.DropTable(
                name: "RobotPaths");

            migrationBuilder.DropTable(
                name: "Robots");

            migrationBuilder.DropTable(
                name: "Devices");

            migrationBuilder.DropTable(
                name: "RobotDestinations");

            migrationBuilder.DropTable(
                name: "Locations");
        }
    }
}
