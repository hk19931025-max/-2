export enum ContractStatus {
  DRAFT = '草稿',
  PENDING = '审批中',
  APPROVED = '已生效',
  REJECTED = '已驳回',
}

export interface Contract {
  id: string;
  name: string;
  partner: string;
  amount: number;
  progress: number;
  status: ContractStatus;
  date: string;
  type?: string;
}

export interface ApprovalStep {
  id: string;
  title: string;
  status: 'completed' | 'current' | 'pending';
  assignee: string;
  role: string;
  timestamp?: string;
  comment?: string;
  avatar: string;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  LIST = 'LIST',
  NEW_APPLICATION = 'NEW_APPLICATION',
  APPROVAL_DETAIL = 'APPROVAL_DETAIL',
}