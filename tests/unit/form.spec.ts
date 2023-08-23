import { mount } from '@vue/test-utils'
import FormComponent from '@/FormComponent.vue'
import { sleep } from "@/utils"
import { TouchFieldV2 } from '@/interfaces';
import { defineAsyncComponent } from 'vue';

const waiting = async (form: any) => {
  await sleep(500);
  await form.vm.$nextTick();
}

const header = (form: any) => form.get('[data-test="header"]')

const clearBtn = (form: any) => form.get('[data-test-id="clear-button"]')

const backBtn = (form: any) => form.get('[data-test-id="back-button"]')

const nextBtn = (form: any) => form.get('[data-test-id="next-button"]')

const customBtnExists = (form: any, name: string) => form.find(`[data-test-id="${name}-button"]`).exists()

const fieldExists = (form: any, name: string) => form.find(`[field-test-id="${name}"]`).exists()

const errorSection = (form: any) => form.get('[data-test="error-message"]')

describe('Form rendering test', () => {
  it('Renders form with basic state adapted from the form declaration', async () => {
    // Arrange
    const form = mount(FormComponent, {
        props: {
            fields: [
                {
                  id: "hello_world",
                  helpText: "Hello World",
                  type: "Text"
                }
            ],
            onFinish: () => { /** N/A */ }
        }
    })
    await waiting(form);
    // act and assert
    expect((await header(form)).text()).toMatch("Hello World")
    expect((await form.get('[data-test="form-element"]'))).toBeDefined()
    expect((await form.findAll('[data-test="button"]'))).toHaveLength(4)
  })

  it ('Renders dynamic components into view', async () => {
    const form = mount(FormComponent, {
      props: {
        fields: [
          {
            id: "first_field",
            helpText: "Hello World",
            type: "Text",
            isRequired: () => false
          },
          {
            id: "second_field",
            helpText: "Hello World",
            type: "Select",
            isRequired: () => false
          },
          {
            id: "third_field",
            helpText: "Hello World",
            type: "Number",
            isRequired: () => false
          }
        ],
        onFinish: () => { /** N/A */ }
      }
    })

    await waiting(form)

    expect((await fieldExists(form, 'text-field')));

    (await nextBtn(form)).trigger('click')

    await waiting(form)

    expect((await fieldExists(form, 'select-field')));

    (await nextBtn(form)).trigger('click')

    await waiting(form)

    expect((await fieldExists(form, 'number-field')));
  })

  it('Renders a custom button defined in the form template', async () => {
    const form = mount(FormComponent, {
        props: {
            fields: [
                {
                  id: "with_custom_button",
                  helpText: "Custom button",
                  type: "Text",
                  buttons: {
                    'custom': {
                      index: 1,
                      visible: true,
                      slot: "end",
                      name: "Custom button",
                      action: () => undefined
                    }
                  }
                }
            ],
            onFinish: () => { /** N/A */ }
        }
    })

    await waiting(form);
    expect((await form.get('[data-test-id="custom-button"]'))).toBeDefined()
  })

  it('Tests visibility setting of a button', async () => {
    const testForm =  {
      props: {  
          fields: [
            {
              id: "first_page",
              helpText: "First page",
              type: "Text",
              isRequired: () => false,
              buttons: {
                'visible': {
                  index: 0,
                  name: "Visible button",
                  visible: true,
                  action: () => undefined
                },
                'invisible': {
                  index: 0,
                  name: "Invisible button",
                  visible: false,
                  action: () => undefined
                }
              }
            }
          ],
          onFinish: () => { /** N/A */ }
      }
    }

    const form = mount(FormComponent, testForm)

    await waiting(form)

    expect((await customBtnExists(form, 'visible'))).toBeTruthy()

    expect((await customBtnExists(form, 'invisible'))).toBeFalsy()
  })

  it('Test form presets', async () => {
    const form = mount(FormComponent, {
      props: {
        fields: [
          {
            id: "first_page",
            helpText: "First page",
            type: "Text",
            preset: () => {
              return {
                helpText: "Alternative text preset",
                hasErrors: true,
                error: "Yay!"
              }
            }
          }
        ],
        onFinish: () => { /**Hello */ }
      }
    })

    await waiting(form);

    expect((await header(form)).text()).toMatch('Alternative text preset')

    expect((await errorSection(form)).text()).toMatch('Yay!')
  })

  it('It supports custom imported components', async () => {
    const form = mount(FormComponent, {
      props: {
        fields: [
          {
            id: "custom_component",
            helpText: "Custom component",
            type: () => defineAsyncComponent(() => import('@/fields/TT_TextInput.vue'))
          }
        ],
        onFinish: () => undefined
      },
    })

    await waiting(form)

    expect((await form.get('[data-test="form-element"]'))).toBeDefined()
  })
})

describe('Form events tests', () => {
  it('Resets field state after clear button has been clicked', async () => {
    const form = mount(FormComponent, {
      props: {
        fields: [
          {
            id: "test_data",
            helpText: "First page",
            type: 'Text',
            isRequired: () => false,
            onEvent: (e) => {
              if (e.state === 'beforeNext') {
                return {
                  fs: {
                    helpText: "I have changed something",
                    canNext: false
                  }
                }
              }
            }
          }
        ] as TouchFieldV2[],
        onFinish: () => undefined
      }
    })

    await waiting(form)

    expect((await header(form)).text()).toMatch('First page')    
    
    nextBtn(form).trigger('click')

    await waiting(form)

    expect((await header(form)).text()).toMatch('I have changed something')
  
    await clearBtn(form).trigger('click')
  
    await waiting(form)
  
    expect((await header(form)).text()).toMatch('First page')
  })

  it('Executes all form validations at the end of the form and generates error messages on the side menu and fails to proceed.', async () => {
    const form = mount(FormComponent, {
      props: {
        onFinish: () => undefined,
        fields: [
          {
            id: "first_page",
            helpText: "First page",
            type: "Text",
            isRequired: () => false,
            onEvent: (e: any) => {
              if (e.state === 'onload') {
                e.fs.buttons.mount.action(e.fs, e.allFields, 'fourth_page')
              }
            }
          },
          {
            id: "second_page",
            helpText: "Second page",
            type: "Text",
          },
          {
            id: "third_page",
            helpText: "Third page",
            type: "Text",
          },
          {
            id: "fourth_page",
            helpText: "Fourth page",
            type: "Text",
            isRequired: () => false
          }
        ]
      }
    })
    
    await waiting(form);

    expect((await header(form)).text()).toMatch('Fourth page');

    (await nextBtn(form)).trigger('click');

    await waiting(form)

    const sideMenuErrors: any = form.findAll('[data-test="side-menu-highlighted-error-field"]')

    expect(sideMenuErrors.length).toEqual(2)
  })
})

describe('Form navigation test', () => {
  const testForm =  {
    props: {  
        fields: [
          {
            id: "first_page",
            helpText: "First page",
            type: "Text",
            isRequired: () => false
          },
          {
            id: "second_page",
            helpText: "Second page",
            type: "Text",
            isRequired: () => false
          }
        ],
        onFinish: () => { /** N/A */ }
    }
  }

  it('Navigates the form from the first page to the last page and back to the first page', async () => {
      // Arrange
      const form = mount(FormComponent, {
        props: {  
          fields: [
            {
              id: "first_page",
              helpText: "First page",
              type: "Text",
              isRequired: () => false
            },
            {
              id: "second_page",
              helpText: "Second page",
              type: "Text",
              isRequired: () => false
            },
            {
              id: "third_page",
              helpText: "Third page",
              type: "Text",
              isRequired: () => false
            }
          ],
          onFinish: () => { /** N/A */ }
      }
      })
      // Advance pages forward till you hit the last page
      for(const page of ['First page', 'Second page', 'Third page']) {
        await waiting(form);
        expect((await header(form)).text()).toMatch(page);
        (await nextBtn(form)).trigger('click')
      }

      // advance pages forward till you hit the first page
      for(const page of ['Third page', 'Second page', 'First page']) {
        await waiting(form);
        expect((await header(form)).text()).toMatch(page);
        (await backBtn(form)).trigger('click')
      } 
  })

  it('Finishes the form when end of form is reached', async () => {
    // Arrange
    const form = mount(FormComponent, testForm)
    // Act

    await waiting(form);

    expect((await header(form)).text()).toMatch('First page');
    (await nextBtn(form)).trigger('click')

    await waiting(form);

    expect((await header(form)).text()).toMatch('Second page');
    (await nextBtn(form)).trigger('click')

    await waiting(form);

    expect((await header(form)).text()).toMatch('Second page')   
  })

  it('Fails to proceed to the next page if the field requires a value', async () => {
    // Arrange
    const form = mount(FormComponent, {
      props: {  
        fields: [
          {
            id: "first_page",
            helpText: "First page",
            type: "Text",
            isRequired: () => true
          },
          {
            id: "second_page",
            helpText: "Second page",
            type: "Text",
            isRequired: () => false
          }
        ],
        onFinish: () => { /** N/A */ }
      }
    })

    await waiting(form);

    expect((await header(form)).text()).toMatch('First page');
    (await nextBtn(form)).trigger('click')

    await waiting(form);

    expect((await errorSection(form).text())).toMatch('Required data is missing')

    expect((await header(form)).text()).toMatch('First page')
  })

  it('Checks if custom validation hook works', async () => {
    const form = mount(FormComponent, {
      props: {  
        fields: [
          {
            id: "first_page",
            helpText: "First page",
            type: "Text",
            isRequired: () => false,
            validation: () => null
          },
          {
            id: "second_page",
            helpText: "Second page",
            type: "Text",
            isRequired: () => false,
            validation: () => "An error has occured"
          }
        ],
        onFinish: () => { /** N/A */ }
      }
    })
    await waiting(form);
    (await nextBtn(form)).trigger('click')

    await waiting(form)

    expect((await form.find('[data-test="error-message"]')).exists()).toBeFalsy();
    expect((await header(form)).text()).toMatch('Second page');

    (await nextBtn(form)).trigger('click')
    await waiting(form)
    expect((await errorSection(form).text())).toMatch('An error has occured')
  })

  it('Checks if beforeNext hook works by preventing proceeding to the next page', async () => {
    const form = mount(FormComponent, {
      props: {  
        fields: [
          {
            id: "first_page",
            helpText: "First page",
            type: "Text",
            isRequired: () => false,
            onEvent: (e: any) => {
              if (e.state === 'beforeNext') {
                return { fs: { ...e.fs, canNext: false }}
              }
            }
          },
          {
            id: "second_page",
            helpText: "Second page",
            type: "Text",
            isRequired: () => false
          }
        ],
        onFinish: () => { /** N/A */ }
      }
    })

    await waiting(form)

    expect((await header(form).text())).toMatch('First page');
    (await nextBtn(form)).trigger('click')
    
    await waiting(form)
    expect((await header(form).text())).toMatch('First page');    
  })

  it('Skips a field which is conditionally false during navigation and renders fields that are conditionally true', async () => {
    const form = mount(FormComponent, {
      props: {  
        fields: [
          {
            id: "first_page",
            helpText: "First page",
            type: "Text",
            isRequired: () => false,
            condition: () => true
          },
          {
            id: "second_page",
            helpText: "Second page",
            type: "Text",
            condition: () => false,
            isRequired: () => false
          },
          {
            id: "third_page",
            helpText: "Third page",
            type: "Text",
            isRequired: () => false,
            condition: () => true
          }
        ],
        onFinish: () => { /** N/A */ }
      }
    })

    await waiting(form)

    expect((await header(form)).text()).toMatch('First page');
    (await nextBtn(form)).trigger('click')

    await waiting(form)
    expect((await header(form)).text()).toMatch('Third page');
  })
})