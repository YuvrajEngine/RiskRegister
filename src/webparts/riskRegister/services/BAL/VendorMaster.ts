import SPCRUDOPS from "../DAL/spcrudops";
import { IRiskRegisterProps } from "../../components/IRiskRegisterProps";

export interface IVendorMasterData {
  Id: number;
  Title: string;
  VendorName: string;
  VendorCode: string;
  ContactPerson: string;
  VendorEmailID: string;
}

export interface IVendorMasterPayload {
  Title?: string;
  VendorName?: string;
  VendorCode?: string;
  ContactPerson?: string;
  VendorEmailID?: string;
}

const VendorMasterOps = () => {
  const spcrudops = SPCRUDOPS();

  const getVendorMasterData = async (
    filter: string,
    orderBy: string,
    props: IRiskRegisterProps
  ): Promise<IVendorMasterData[]> => {
    try {
      const sp = await spcrudops;
      const response = await sp.getData(
        "VendorMaster",
        "Id,Title,VendorName,VendorCode,ContactPerson,VendorEmailID",
        "",
        filter,
        { column: orderBy || "Id", isAscending: true },
        props
      );
      return response as IVendorMasterData[];
    } catch (error) {
      console.error("VendorMaster - getVendorMasterData Error:", error);
      throw error;
    }
  };

  const createVendorMaster = async (
    payload: IVendorMasterPayload,
    props: IRiskRegisterProps
  ): Promise<any> => {
    try {
      const sp = await spcrudops;
      const response = await sp.insertData("VendorMaster", payload, props);
      return response;
    } catch (error) {
      console.error("VendorMaster - createVendorMaster Error:", error);
      throw error;
    }
  };

  const updateVendorMaster = async (
    id: number,
    payload: IVendorMasterPayload,
    props: IRiskRegisterProps
  ): Promise<any> => {
    try {
      const sp = await spcrudops;
      const response = await sp.updateData("VendorMaster", id, payload, props);
      return response;
    } catch (error) {
      console.error("VendorMaster - updateVendorMaster Error:", error);
      throw error;
    }
  };

  const deleteVendorMaster = async (
    id: number,
    props: IRiskRegisterProps
  ): Promise<any> => {
    try {
      const sp = await spcrudops;
      const response = await sp.deleteData("VendorMaster", id, props);
      return response;
    } catch (error) {
      console.error("VendorMaster - deleteVendorMaster Error:", error);
      throw error;
    }
  };

  return {
    getVendorMasterData,
    createVendorMaster,
    updateVendorMaster,
    deleteVendorMaster,
  };
};

export default VendorMasterOps;