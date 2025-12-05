import { Sequelize, Model, DataTypes, Optional } from "sequelize";

export interface UserAttributes {
  id: number;
  name: string;
  email: string;
  contactNumber: string | null;
  company: string | null;
  address: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserCreationAttributes extends Optional<UserAttributes, "id" | "contactNumber" | "company" | "address" | "createdAt" | "updatedAt"> {}

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public name!: string;
  public email!: string;
  public contactNumber!: string | null;
  public company!: string | null;
  public address!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

export function initUserModel(sequelize: Sequelize) {
  User.init(
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: new DataTypes.STRING(128),
        allowNull: false,
      },
      email: {
        type: new DataTypes.STRING(256),
        allowNull: false,
        unique: true,
      },
      contactNumber: {
        type: new DataTypes.STRING(64),
        allowNull: true,
        field: "contact_number",
      },
      company: {
        type: new DataTypes.STRING(256),
        allowNull: true,
      },
      address: {
        type: new DataTypes.STRING(512),
        allowNull: true,
      }
    },
    {
      tableName: "users",
      sequelize,
      timestamps: true,
      underscored: true
    }
  );
}
