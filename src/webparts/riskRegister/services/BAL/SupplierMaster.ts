import SPCRUDOPS from "../DAL/spcrudops";
import { IRiskRegisterProps } from "../../components/IRiskRegisterProps";

export interface ISupplierMasterData {
  Id: number;
  Title: string;
  QuestionnaireType: string;
  SECTIONType: string;
  SN: string;
  Question: string;
  Weight: string;
}

export interface ISupplierMasterPayload {
  Title?: string;
  QuestionnaireTypeId?: number;
  SECTIONType?: string;
  SN?: string;
  Question?: string;
  Weight?: string;
}

const SupplierMasterOps = () => {
  const spcrudops = SPCRUDOPS();

  const getSupplierMasterData = async (
    filter: string,
    orderBy: string,
    props: IRiskRegisterProps
  ): Promise<ISupplierMasterData[]> => {
    try {
      const sp = await spcrudops;
      const response = await sp.getData(
        "SupplierMaster",
        "Id,Title,QuestionnaireType/Id,QuestionnaireType/Title,SECTIONType,SN,Question,Weight",
        "QuestionnaireType",
        filter,
        { column: orderBy || "SN", isAscending: true },
        props
      );
      return response as ISupplierMasterData[];
    } catch (error) {
      console.error("SupplierMaster - getSupplierMasterData Error:", error);
      throw error;
    }
  };

  const createSupplierMaster = async (
    payload: ISupplierMasterPayload,
    props: IRiskRegisterProps
  ): Promise<any> => {
    try {
      const sp = await spcrudops;
      const response = await sp.insertData("SupplierMaster", payload, props);
      return response;
    } catch (error) {
      console.error("SupplierMaster - createSupplierMaster Error:", error);
      throw error;
    }
  };

  const updateSupplierMaster = async (
    id: number,
    payload: ISupplierMasterPayload,
    props: IRiskRegisterProps
  ): Promise<any> => {
    try {
      const sp = await spcrudops;
      const response = await sp.updateData("SupplierMaster", id, payload, props);
      return response;
    } catch (error) {
      console.error("SupplierMaster - updateSupplierMaster Error:", error);
      throw error;
    }
  };

  const deleteSupplierMaster = async (
    id: number,
    props: IRiskRegisterProps
  ): Promise<any> => {
    try {
      const sp = await spcrudops;
      const response = await sp.deleteData("SupplierMaster", id, props);
      return response;
    } catch (error) {
      console.error("SupplierMaster - deleteSupplierMaster Error:", error);
      throw error;
    }
  };

  return {
    getSupplierMasterData,
    createSupplierMaster,
    updateSupplierMaster,
    deleteSupplierMaster,
  };
};

export default SupplierMasterOps;