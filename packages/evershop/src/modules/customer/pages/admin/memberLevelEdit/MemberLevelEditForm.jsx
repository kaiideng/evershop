import { Card } from '@components/admin/Card';
import { Form } from '@components/common/form/Form';
import { InputField } from '@components/common/form/InputField';
import { NumberField } from '@components/common/form/NumberField';
import { RadioGroupField } from '@components/common/form/RadioGroupField';
import { TextareaField } from '@components/common/form/TextareaField';
import Area from '@components/common/Area';
import React, { useState } from 'react';
import { useQuery, useMutation } from 'urql';

const MemberLevelQuery = `
  query Query {
    memberLevel(id: getContextValue('memberLevelId', null)) {
      memberLevelId
      uuid
      levelName
      levelOrder
      status
      description
      conditions {
        conditionId
        conditionType
        conditionValue
      }
      benefits {
        benefitId
        benefitType
        benefitValue
      }
    }
  }
`;

const UpdateMemberLevelMutation = `
  mutation Mutation($id: Int!, $input: MemberLevelInput!) {
    updateMemberLevel(id: $id, input: $input) {
      memberLevelId
      uuid
      levelName
      levelOrder
      status
      description
    }
  }
`;

const AddConditionMutation = `
  mutation Mutation($input: MemberLevelConditionInput!) {
    addMemberLevelCondition(input: $input) {
      conditionId
      conditionType
      conditionValue
    }
  }
`;

const UpdateConditionMutation = `
  mutation Mutation($id: Int!, $input: MemberLevelConditionInput!) {
    updateMemberLevelCondition(id: $id, input: $input) {
      conditionId
      conditionType
      conditionValue
    }
  }
`;

const DeleteConditionMutation = `
  mutation Mutation($id: Int!) {
    deleteMemberLevelCondition(id: $id)
  }
`;

const AddBenefitMutation = `
  mutation Mutation($input: MemberLevelBenefitInput!) {
    addMemberLevelBenefit(input: $input) {
      benefitId
      benefitType
      benefitValue
    }
  }
`;

const UpdateBenefitMutation = `
  mutation Mutation($id: Int!, $input: MemberLevelBenefitInput!) {
    updateMemberLevelBenefit(id: $id, input: $input) {
      benefitId
      benefitType
      benefitValue
    }
  }
`;

const DeleteBenefitMutation = `
  mutation Mutation($id: Int!) {
    deleteMemberLevelBenefit(id: $id)
  }
`;

export default function MemberLevelEditForm() {
  const [result] = useQuery({ query: MemberLevelQuery });
  const [updateMemberLevel] = useMutation(UpdateMemberLevelMutation);
  const [addCondition] = useMutation(AddConditionMutation);
  const [updateCondition] = useMutation(UpdateConditionMutation);
  const [deleteCondition] = useMutation(DeleteConditionMutation);
  const [addBenefit] = useMutation(AddBenefitMutation);
  const [updateBenefit] = useMutation(UpdateBenefitMutation);
  const [deleteBenefit] = useMutation(DeleteBenefitMutation);
  
  const [newCondition, setNewCondition] = useState({
    conditionType: 'total_spent',
    conditionValue: 0
  });
  
  const [newBenefit, setNewBenefit] = useState({
    benefitType: 'discount',
    benefitValue: { type: 'percentage', value: 0 }
  });
  
  const { data, fetching, error } = result;
  
  if (error) {
    return <div>Error: {error.message}</div>;
  }
  
  if (fetching || !data?.memberLevel) {
    return <div>Loading...</div>;
  }
  
  const { memberLevel } = data;
  
  const handleSubmit = async (formData) => {
    await updateMemberLevel({
      id: memberLevel.memberLevelId,
      input: {
        levelName: formData.levelName,
        levelOrder: parseInt(formData.levelOrder),
        status: parseInt(formData.status),
        description: formData.description
      }
    });
  };
  
  const handleAddCondition = async () => {
    await addCondition({
      input: {
        memberLevelId: memberLevel.memberLevelId,
        conditionType: newCondition.conditionType,
        conditionValue: newCondition.conditionValue
      }
    });
    setNewCondition({ conditionType: 'total_spent', conditionValue: 0 });
  };
  
  const handleAddBenefit = async () => {
    await addBenefit({
      input: {
        memberLevelId: memberLevel.memberLevelId,
        benefitType: newBenefit.benefitType,
        benefitValue: newBenefit.benefitValue
      }
    });
    setNewBenefit({ benefitType: 'discount', benefitValue: { type: 'percentage', value: 0 } });
  };
  
  return (
    <div>
      <Form
        id="memberLevelEditForm"
        method="PATCH"
        action={`/admin/api/member-levels/${memberLevel.uuid}`}
        onSuccess={() => {
          // TODO: Show success message
        }}
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-2 gap-5">
          <div className="col-span-2">
            <Card title="General Information">
              <Card.Session>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <InputField
                      name="levelName"
                      label="Level Name"
                      placeholder="Enter level name"
                      defaultValue={memberLevel.levelName}
                      required
                      validation={{ required: 'Level name is required' }}
                    />
                  </div>
                  <div>
                    <NumberField
                      name="levelOrder"
                      label="Level Order"
                      placeholder="Enter level order"
                      defaultValue={memberLevel.levelOrder}
                      required
                      validation={{ required: 'Level order is required' }}
                    />
                  </div>
                </div>
              </Card.Session>
              <Card.Session>
                <RadioGroupField
                  name="status"
                  label="Status"
                  options={[
                    { label: 'Enabled', value: 1 },
                    { label: 'Disabled', value: 0 }
                  ]}
                  defaultValue={memberLevel.status}
                  required
                  validation={{ required: 'Status is required' }}
                />
              </Card.Session>
              <Card.Session>
                <TextareaField
                  name="description"
                  label="Description"
                  placeholder="Enter level description"
                  defaultValue={memberLevel.description}
                  rows={3}
                />
              </Card.Session>
            </Card>
          </div>
          
          <div className="col-span-2">
            <Card title="Upgrade Conditions">
              <Card.Session>
                <div className="grid grid-cols-3 gap-5">
                  <div>
                    <select
                      value={newCondition.conditionType}
                      onChange={(e) => setNewCondition({ ...newCondition, conditionType: e.target.value })}
                      className="form-control"
                    >
                      <option value="total_spent">Total Spent</option>
                      <option value="order_count">Order Count</option>
                    </select>
                  </div>
                  <div>
                    <input
                      type="number"
                      value={newCondition.conditionValue}
                      onChange={(e) => setNewCondition({ ...newCondition, conditionValue: parseFloat(e.target.value) })}
                      placeholder="Enter value"
                      className="form-control"
                    />
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={handleAddCondition}
                      className="btn btn-primary"
                    >
                      Add Condition
                    </button>
                  </div>
                </div>
              </Card.Session>
              
              <Card.Session>
                <table className="listing">
                  <thead>
                    <tr>
                      <th>Condition Type</th>
                      <th>Value</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memberLevel.conditions.map(condition => (
                      <tr key={condition.conditionId}>
                        <td>
                          <select
                            defaultValue={condition.conditionType}
                            onChange={async (e) => {
                              await updateCondition({
                                id: condition.conditionId,
                                input: {
                                  memberLevelId: memberLevel.memberLevelId,
                                  conditionType: e.target.value,
                                  conditionValue: condition.conditionValue
                                }
                              });
                            }}
                            className="form-control"
                          >
                            <option value="total_spent">Total Spent</option>
                            <option value="order_count">Order Count</option>
                          </select>
                        </td>
                        <td>
                          <input
                            type="number"
                            defaultValue={condition.conditionValue}
                            onChange={async (e) => {
                              await updateCondition({
                                id: condition.conditionId,
                                input: {
                                  memberLevelId: memberLevel.memberLevelId,
                                  conditionType: condition.conditionType,
                                  conditionValue: parseFloat(e.target.value)
                                }
                              });
                            }}
                            className="form-control"
                          />
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteCondition({ id: condition.conditionId });
                            }}
                            className="btn btn-danger"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card.Session>
            </Card>
          </div>
          
          <div className="col-span-2">
            <Card title="Benefits">
              <Card.Session>
                <div className="grid grid-cols-3 gap-5">
                  <div>
                    <select
                      value={newBenefit.benefitType}
                      onChange={(e) => setNewBenefit({ ...newBenefit, benefitType: e.target.value })}
                      className="form-control"
                    >
                      <option value="discount">Discount</option>
                      <option value="free_shipping_threshold">Free Shipping Threshold</option>
                    </select>
                  </div>
                  <div>
                    {newBenefit.benefitType === 'discount' ? (
                      <div className="flex gap-2">
                        <select
                          value={newBenefit.benefitValue.type}
                          onChange={(e) => setNewBenefit({ ...newBenefit, benefitValue: { ...newBenefit.benefitValue, type: e.target.value } })}
                          className="form-control"
                        >
                          <option value="percentage">Percentage</option>
                          <option value="fixed">Fixed Amount</option>
                        </select>
                        <input
                          type="number"
                          value={newBenefit.benefitValue.value}
                          onChange={(e) => setNewBenefit({ ...newBenefit, benefitValue: { ...newBenefit.benefitValue, value: parseFloat(e.target.value) } })}
                          placeholder="Enter value"
                          className="form-control"
                        />
                      </div>
                    ) : (
                      <input
                        type="number"
                        value={newBenefit.benefitValue.value}
                        onChange={(e) => setNewBenefit({ ...newBenefit, benefitValue: { value: parseFloat(e.target.value) } })}
                        placeholder="Enter threshold"
                        className="form-control"
                      />
                    )}
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={handleAddBenefit}
                      className="btn btn-primary"
                    >
                      Add Benefit
                    </button>
                  </div>
                </div>
              </Card.Session>
              
              <Card.Session>
                <table className="listing">
                  <thead>
                    <tr>
                      <th>Benefit Type</th>
                      <th>Value</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memberLevel.benefits.map(benefit => (
                      <tr key={benefit.benefitId}>
                        <td>{benefit.benefitType}</td>
                        <td>{JSON.stringify(benefit.benefitValue)}</td>
                        <td>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteBenefit({ id: benefit.benefitId });
                            }}
                            className="btn btn-danger"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card.Session>
            </Card>
          </div>
        </div>
      </Form>
    </div>
  );
}

export const layout = {
  areaId: 'content',
  sortOrder: 10
};

export const query = MemberLevelQuery;
