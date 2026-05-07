import type { FormSchema } from '@/types/form-schema';

export const userFormSchema: FormSchema = {
  title: '用户信息登记表',
  description: '请填写以下信息完成注册',
  fields: [
    {
      key: 'username',
      type: 'text',
      label: '用户名',
      placeholder: '请输入用户名',
      required: true,
      minLength: 2,
      maxLength: 20,
      description: '用户名长度为2-20个字符'
    },
    {
      key: 'email',
      type: 'text',
      label: '邮箱',
      placeholder: '请输入邮箱地址',
      required: true,
      pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
      description: '请输入有效的邮箱地址'
    },
    {
      key: 'password',
      type: 'text',
      label: '密码',
      placeholder: '请输入密码',
      required: true,
      minLength: 6,
      maxLength: 16,
      description: '密码长度为6-16个字符'
    },
    {
      key: 'age',
      type: 'number',
      label: '年龄',
      placeholder: '请输入年龄',
      required: true,
      min: 18,
      max: 100,
      step: 1,
      description: '年龄必须在18-100岁之间'
    },
    {
      key: 'gender',
      type: 'radio',
      label: '性别',
      required: true,
      options: [
        { label: '男', value: 'male' },
        { label: '女', value: 'female' },
        { label: '保密', value: 'secret' }
      ],
      default: 'secret'
    },
    {
      key: 'education',
      type: 'select',
      label: '学历',
      placeholder: '请选择学历',
      required: true,
      options: [
        { label: '高中', value: 'high_school' },
        { label: '大专', value: 'college' },
        { label: '本科', value: 'bachelor' },
        { label: '硕士', value: 'master' },
        { label: '博士', value: 'doctor' }
      ]
    },
    {
      key: 'hobbies',
      type: 'checkbox',
      label: '兴趣爱好',
      options: [
        { label: '阅读', value: 'reading' },
        { label: '音乐', value: 'music' },
        { label: '运动', value: 'sports' },
        { label: '旅行', value: 'travel' },
        { label: '美食', value: 'food' },
        { label: '摄影', value: 'photography' }
      ]
    },
    {
      key: 'userType',
      type: 'radio',
      label: '用户类型',
      required: true,
      options: [
        { label: '个人用户', value: 'personal' },
        { label: '企业用户', value: 'enterprise' }
      ],
      default: 'personal'
    },
    {
      key: 'idCard',
      type: 'text',
      label: '身份证号',
      placeholder: '请输入身份证号',
      pattern: '^\\d{17}[\\dXx]$',
      description: '请输入18位身份证号',
      showWhen: {
        field: 'userType',
        value: 'personal'
      }
    },
    {
      key: 'companyInfo',
      type: 'group',
      label: '企业信息',
      showWhen: {
        field: 'userType',
        value: 'enterprise'
      },
      fields: [
        {
          key: 'companyName',
          type: 'text',
          label: '公司名称',
          placeholder: '请输入公司名称',
          required: true
        },
        {
          key: 'companyAddress',
          type: 'textarea',
          label: '公司地址',
          placeholder: '请输入公司详细地址',
          maxLength: 200
        },
        {
          key: 'employeeCount',
          type: 'select',
          label: '员工规模',
          placeholder: '请选择员工规模',
          options: [
            { label: '1-10人', value: 'small' },
            { label: '11-50人', value: 'medium' },
            { label: '51-200人', value: 'large' },
            { label: '200人以上', value: 'enterprise' }
          ]
        }
      ]
    },
    {
      key: 'contacts',
      type: 'array',
      label: '紧急联系人',
      min: 1,
      max: 3,
      itemSchema: {
        type: 'group',
        label: '联系人',
        fields: [
          {
            key: 'name',
            type: 'text',
            label: '姓名',
            placeholder: '请输入姓名',
            required: true
          },
          {
            key: 'phone',
            type: 'text',
            label: '电话',
            placeholder: '请输入电话号码',
            required: true,
            pattern: '^1[3-9]\\d{9}$',
            description: '请输入有效的手机号'
          },
          {
            key: 'relation',
            type: 'select',
            label: '关系',
            placeholder: '请选择关系',
            options: [
              { label: '父母', value: 'parent' },
              { label: '配偶', value: 'spouse' },
              { label: '兄弟姐妹', value: 'sibling' },
              { label: '朋友', value: 'friend' },
              { label: '其他', value: 'other' }
            ]
          }
        ]
      }
    },
    {
      key: 'birthdate',
      type: 'date',
      label: '出生日期',
      placeholder: '请选择出生日期'
    },
    {
      key: 'registerTime',
      type: 'datetime',
      label: '预约时间',
      placeholder: '请选择预约时间'
    },
    {
      key: 'remark',
      type: 'textarea',
      label: '备注',
      placeholder: '请输入备注信息（最多500字）',
      maxLength: 500
    }
  ]
};

export const simpleContactSchema: FormSchema = {
  title: '联系我们',
  fields: [
    {
      key: 'name',
      type: 'text',
      label: '姓名',
      placeholder: '您的姓名',
      required: true
    },
    {
      key: 'phone',
      type: 'text',
      label: '电话',
      placeholder: '联系电话',
      required: true,
      pattern: '^1[3-9]\\d{9}$'
    },
    {
      key: 'email',
      type: 'text',
      label: '邮箱',
      placeholder: '电子邮箱'
    },
    {
      key: 'message',
      type: 'textarea',
      label: '留言',
      placeholder: '请输入您的留言',
      maxLength: 500
    }
  ]
};

export const productOrderSchema: FormSchema = {
  title: '产品订单',
  fields: [
    {
      key: 'productType',
      type: 'select',
      label: '产品类型',
      required: true,
      options: [
        { label: '普通商品', value: 'normal' },
        { label: '虚拟商品', value: 'virtual' },
        { label: '订阅服务', value: 'subscription' }
      ]
    },
    {
      key: 'quantity',
      type: 'number',
      label: '购买数量',
      required: true,
      min: 1,
      max: 100,
      default: 1,
      showWhen: {
        field: 'productType',
        value: 'normal'
      }
    },
    {
      key: 'duration',
      type: 'select',
      label: '订阅时长',
      required: true,
      options: [
        { label: '1个月', value: 1 },
        { label: '3个月', value: 3 },
        { label: '6个月', value: 6 },
        { label: '12个月', value: 12 }
      ],
      showWhen: {
        field: 'productType',
        value: 'subscription'
      }
    },
    {
      key: 'address',
      type: 'group',
      label: '收货地址',
      showWhen: {
        field: 'productType',
        value: 'normal'
      },
      fields: [
        {
          key: 'province',
          type: 'select',
          label: '省份',
          required: true,
          options: [
            { label: '北京', value: 'beijing' },
            { label: '上海', value: 'shanghai' },
            { label: '广东', value: 'guangdong' },
            { label: '浙江', value: 'zhejiang' }
          ]
        },
        {
          key: 'city',
          type: 'text',
          label: '城市',
          placeholder: '请输入城市',
          required: true
        },
        {
          key: 'detail',
          type: 'textarea',
          label: '详细地址',
          placeholder: '请输入详细地址',
          required: true
        }
      ]
    }
  ]
};
